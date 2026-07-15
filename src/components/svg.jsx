const path = pathRef.current;

const totalLength = path.getTotalLength();

const point = path.getPointAtLength(
  totalLength * (item.progress / 100)
);

x = point.x;
y = point.y;