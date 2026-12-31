const words = <p>some text that is long enough to take more than one line, {name}, with <b>bold</b> words. The end</p>;
const mapped = <ul>{items.map(item => <li key={item.id}>{item.name}</li>)}</ul>;
const long = <ul>{items.map(item => <Item key={item.id} {...item} name={item.name} description="long" />)}</ul>;
const chained = <ul>{items?.map(item => <li />)}</ul>;
useEffect(() => <div className="an attribute that is long">and some text that is long enough</div>, [a, b]);
useEffect(() => { return <div className="an attribute that is long">and text long enough</div>; });
const template = <style jsx>{`
	a { color: red; }
`}</style>;
const tagged = <style>{css`a { color: red }`}</style>;
const array = [<a />, <Component attribute="a value that is long" another={value}>some text</Component>];
const operand = <a>{b.c}{d + e}{await f}{await (<g />)}{!h}{new I()}{import("j")}</a>;
const object = { key: <Component attribute="a value that is long" another={value}>some text</Component> };
const verbatim = <a> 
b <c d="e
f" /></a>;
