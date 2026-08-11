import { Sidebar, Menu, MenuItem } from 'react-pro-sidebar';
import { IoIosArrowDropleftCircle } from 'react-icons/io';
import { useState, useRef, useEffect } from 'react';
import ForecastSidebarMenu from '../../core/ForecastDashboardPage/ForecastSidebarMenu';
import BimstecSidebarMenu from '../../core/BimstecDashboard/BimstecSidebarMenu';
import { useLocation } from 'react-router-dom';

const MyProSidebar = () => {
  const [isCollapsed, setCollapsed] = useState(false);
  const [width, setWidth] = useState(260); // Initial sidebar width in pixels
  const location = useLocation();
  const isDragging = useRef(false);
  const sidebarRef = useRef(null);

  // Toggle the sidebar collapse state
  const handleToggleSidebar = () => {
    setCollapsed((prev) => !prev);
  };

  // Handle mouse down to start dragging
  const handleMouseDown = (e) => {
    isDragging.current = true;
    document.body.style.userSelect = 'none'; // Prevent text selection while dragging
  };

  // Handle mouse move to resize sidebar
  const handleMouseMove = (e) => {
    if (isDragging.current) {
      const newWidth = e.clientX; // Use mouse X position as the new width
      if (newWidth >= 200 && newWidth <= 500) {
        // Set min and max width
        setWidth(newWidth);
      }
    }
  };

  // Handle mouse up to stop dragging
  const handleMouseUp = () => {
    isDragging.current = false;
    document.body.style.userSelect = ''; // Re-enable text selection
  };

  // Add event listeners for mouse move and mouse up
  useEffect(() => {
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  // Get current path
  const { pathname } = location;

  // Determine which sidebar menu to render
  const isForecast = pathname.startsWith('/forecast-dashboard');
  const isBimstec = pathname.startsWith('/bimstec-charts');
  return (
    <div className="flex h-screen">
      <>
        <Sidebar
          collapsed={isCollapsed}
          backgroundColor="#003244"
          className="text-white shadow-lg"
        >
          <Menu iconShape="square">
            <MenuItem
              onClick={handleToggleSidebar}
              className="relative right-0 flex cursor-pointer items-center justify-center"
              style={{ pointerEvents: 'auto', backgroundColor: 'transparent' }}
            >
              <IoIosArrowDropleftCircle
                className={`absolute right-7 text-2xl transition-transform duration-300 ${
                  isCollapsed ? 'rotate-180' : 'rotate-0'
                }`}
              />
            </MenuItem>

            {isForecast && <ForecastSidebarMenu />}
            {isBimstec && <BimstecSidebarMenu />}
          </Menu>
        </Sidebar>

        {!isCollapsed && (
          <div
            onMouseDown={handleMouseDown}
            style={{
              position: 'absolute',
              right: 0,
              top: 0,
              height: '100%',
              width: '5px',
              backgroundColor: '#ccc',
              cursor: 'ew-resize',
              zIndex: 10,
            }}
          />
        )}
      </>
    </div>
  );
};

export default MyProSidebar;
