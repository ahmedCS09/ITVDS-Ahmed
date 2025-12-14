// --- STYLING VARIABLES (Consistent with Dashboard) ---
const STYLES = {
    DARK_BG: '#121212',
    CARD_BG: '#1e1e1e',
    LIGHT_TEXT: '#f0f0f0',
    GREY_TEXT: '#999',
    PRIMARY_RED: '#ff4747',
    SUCCESS_GREEN: '#00ff00',
    RADIUS: '8px',
};

// Mock data (In a real app, this would be fetched based on challan.Plate_Number)
const MOCK_EXCISE_DATA = {
    cnic: '12345-6789012-3',
    owner_name: 'Waqi Shakil',
    vehicle_type: 'Sedan (Toyota Corolla)'
};

const Modal = (props) => {

const { open, close } = props
const isPending = open.status === 'Pending';

    if (!open) return null;

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.7)', // Dark overlay
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000,
        }} onClick={close}>
            
            {/* Modal Content Container (Wide layout) */}
            <div style={{
                backgroundColor: STYLES.DARK_BG,
                width: '90%',
                maxWidth: '1200px',
                borderRadius: STYLES.RADIUS,
                boxShadow: '0 5px 15px rgba(0, 0, 0, 0.5)',
                padding: '25px',
                display: 'flex',
                gap: '30px',
                // Prevent click inside from closing the modal
                overflowY: 'auto',
                maxHeight: '90vh',
            }}>
                
                {/* Close Button */}
                <button 
                    onClick={close} 
                    style={{
                        position: 'absolute',
                        top: '15px',
                        right: '15px',
                        background: 'none',
                        border: 'none',
                        color: STYLES.GREY_TEXT,
                        fontSize: '24px',
                        cursor: 'pointer',
                        zIndex: 1001,
                    }}>
                    &times;
                </button>

                {/* LEFT COLUMN: EVIDENCE (60% Width) */}
                <div style={{ flex: 3, minWidth: '400px' }}>
                    <h2 style={{ color: STYLES.PRIMARY_RED, borderBottom: `2px solid ${STYLES.PRIMARY_RED}`, paddingBottom: '10px', marginBottom: '20px' }}>
                        Violation Evidence: {open.type}
                    </h2>

                    {/* Image Placeholder - Uses Car_Image/Violation_Image_1 from your schema */}
                    <div style={{
                        backgroundColor: STYLES.CARD_BG,
                        height: '350px',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        fontSize: '20px',
                        color: STYLES.GREY_TEXT,
                        borderRadius: STYLES.RADIUS,
                        marginBottom: '15px',
                        border: '1px dashed #444',
                    }}>
                        {/* In production, use: <img src={challan.Violation_Image_1} alt="Violation Evidence" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> */}
                        [Image Placeholder: {open.type}]
                    </div>

                    {/* Location/Time Details */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', fontSize: '14px' }}>
                        <div style={{ backgroundColor: STYLES.CARD_BG, padding: '15px', borderRadius: STYLES.RADIUS }}>
                            <p style={{ color: STYLES.GREY_TEXT, margin: 0 }}>Location (GPS/Map)</p>
                            <p style={{ color: STYLES.LIGHT_TEXT, fontWeight: 'bold', margin: '5px 0 0' }}>Street XYZ, Near Block A</p>
                        </div>
                        <div style={{ backgroundColor: STYLES.CARD_BG, padding: '15px', borderRadius: STYLES.RADIUS }}>
                            <p style={{ color: STYLES.GREY_TEXT, margin: 0 }}>Date & Time Issued</p>
                            <p style={{ color: STYLES.LIGHT_TEXT, fontWeight: 'bold', margin: '5px 0 0' }}>{open.date} @ 10:45:32 AM</p>
                        </div>
                    </div>
                </div>

                {/* RIGHT COLUMN: DETAILS & ACTIONS (40% Width) */}
                <div style={{ flex: 2, paddingTop: '10px' }}>

                    {/* 1. VIOLATION & FINE SUMMARY */}
                    <h3 style={{ color: STYLES.LIGHT_TEXT, marginTop: 0 }}>Challan Summary</h3>
                    <DetailRow label="Violation ID" value={open.id} />
                    <DetailRow label="Category" value={open.type} />
                    <DetailRow label="Fine Amount" value={`PKR ${open.amount}`} highlight={true} />
                    <DetailRow label="Challan Status" value={open.status} 
                        statusColor={isPending ? STYLES.PRIMARY_RED : STYLES.SUCCESS_GREEN} />
                    
                    <div style={{ height: '1px', backgroundColor: '#333', margin: '20px 0' }} />

                    {/* 2. VEHICLE & OWNER INFO */}
                    <h3 style={{ color: STYLES.LIGHT_TEXT }}>Vehicle Information</h3>
                    <DetailRow label="Plate Number" value={open.vehicle} />
                    <DetailRow label="Owner Name" value={MOCK_EXCISE_DATA.owner_name} />
                    <DetailRow label="Vehicle Type" value={MOCK_EXCISE_DATA.vehicle_type} />
                    <DetailRow label="Owner CNIC" value={MOCK_EXCISE_DATA.cnic} />

                    <div style={{ height: '1px', backgroundColor: '#333', margin: '20px 0' }} />


                    {/* 3. ACTIONS */}
                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '15px', marginTop: '30px' }}>
                        
                        {isPending && (
                            <button style={{
                                backgroundColor: STYLES.PRIMARY_RED,
                                color: STYLES.LIGHT_TEXT,
                                border: 'none',
                                padding: '12px 25px',
                                borderRadius: STYLES.RADIUS,
                                fontWeight: 'bold',
                                cursor: 'pointer',
                            }}>
                                Proceed to Payment
                            </button>
                        )}
                        
                        {!isPending && (
                            <button style={{
                                backgroundColor: STYLES.SUCCESS_GREEN,
                                color: STYLES.DARK_BG,
                                border: 'none',
                                padding: '12px 25px',
                                borderRadius: STYLES.RADIUS,
                                fontWeight: 'bold',
                                cursor: 'pointer',
                            }}>
                                Download Official Receipt
                            </button>
                        )}

                        <button onClick={close} style={{
                            backgroundColor: '#444',
                            color: STYLES.LIGHT_TEXT,
                            border: 'none',
                            padding: '12px 25px',
                            borderRadius: STYLES.RADIUS,
                            cursor: 'pointer',
                        }}>
                            Close
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
};

// Helper component for clean detail rows
const DetailRow = ({ label, value, highlight, statusColor }) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: `1px dotted #2b2b2b` }}>
        <span style={{ color: STYLES.GREY_TEXT }}>{label}:</span>
        <span style={{ 
            color: statusColor || (highlight ? STYLES.PRIMARY_RED : STYLES.LIGHT_TEXT),
            fontWeight: highlight ? 'bold' : 'normal',
        }}>{value}</span>
    </div>
);

export default Modal