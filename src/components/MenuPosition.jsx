const MenuPosition = (item) => (
  <div className="text-propa-dirty-white w-full flex justify-between text-small leading-[2] animate-menu">
    <div>
      <p className="w-[250px]">{item.name}</p>
      <p className="w-[250px] text-[12px]">{item.composition}</p>
    </div>
    <div>
      <p>{item.price} zł</p>
    </div>
  </div>
);

export default MenuPosition;
