## parses: tree

```
Program[0,1038] sourceType="module"
  body[0]: VariableDeclaration[0,119] kind="const"
    declarations: VariableDeclarator[6,118]
      id: Identifier[6,11] name="words"
      init: JSXElement[14,118]
        openingElement: JSXOpeningElement[14,17]
          name: JSXIdentifier[15,16] name="p"
        children[0]: JSXText[17,75] value="some text that is long enough to take more than one line, " raw="some text that is long enough to take more than one line, "
        children[1]: JSXExpressionContainer[75,81]
          expression: Identifier[76,80] name="name"
        children[2]: JSXText[81,88] value=", with " raw=", with "
        children[3]: JSXElement[88,99]
          openingElement: JSXOpeningElement[88,91]
            name: JSXIdentifier[89,90] name="b"
          children: JSXText[91,95] value="bold" raw="bold"
          closingElement: JSXClosingElement[95,99]
            name: JSXIdentifier[97,98] name="b"
        children[4]: JSXText[99,114] value=" words. The end" raw=" words. The end"
        closingElement: JSXClosingElement[114,118]
          name: JSXIdentifier[116,117] name="p"
  body[1]: VariableDeclaration[120,200] kind="const"
    declarations: VariableDeclarator[126,199]
      id: Identifier[126,132] name="mapped"
      init: JSXElement[135,199]
        openingElement: JSXOpeningElement[135,139]
          name: JSXIdentifier[136,138] name="ul"
        children: JSXExpressionContainer[139,194]
          expression: CallExpression[140,193]
            callee: MemberExpression[140,149]
              object: Identifier[140,145] name="items"
              property: Identifier[146,149] name="map"
            arguments: ArrowFunctionExpression[150,192] expression
              params: Identifier[150,154] name="item"
              body: JSXElement[158,192]
                openingElement: JSXOpeningElement[158,176]
                  name: JSXIdentifier[159,161] name="li"
                  attributes: JSXAttribute[162,175]
                    name: JSXIdentifier[162,165] name="key"
                    value: JSXExpressionContainer[166,175]
                      expression: MemberExpression[167,174]
                        object: Identifier[167,171] name="item"
                        property: Identifier[172,174] name="id"
                children: JSXExpressionContainer[176,187]
                  expression: MemberExpression[177,186]
                    object: Identifier[177,181] name="item"
                    property: Identifier[182,186] name="name"
                closingElement: JSXClosingElement[187,192]
                  name: JSXIdentifier[189,191] name="li"
        closingElement: JSXClosingElement[194,199]
          name: JSXIdentifier[196,198] name="ul"
  body[2]: VariableDeclaration[201,313] kind="const"
    declarations: VariableDeclarator[207,312]
      id: Identifier[207,211] name="long"
      init: JSXElement[214,312]
        openingElement: JSXOpeningElement[214,218]
          name: JSXIdentifier[215,217] name="ul"
        children: JSXExpressionContainer[218,307]
          expression: CallExpression[219,306]
            callee: MemberExpression[219,228]
              object: Identifier[219,224] name="items"
              property: Identifier[225,228] name="map"
            arguments: ArrowFunctionExpression[229,305] expression
              params: Identifier[229,233] name="item"
              body: JSXElement[237,305]
                openingElement: JSXOpeningElement[237,305] selfClosing
                  name: JSXIdentifier[238,242] name="Item"
                  attributes[0]: JSXAttribute[243,256]
                    name: JSXIdentifier[243,246] name="key"
                    value: JSXExpressionContainer[247,256]
                      expression: MemberExpression[248,255]
                        object: Identifier[248,252] name="item"
                        property: Identifier[253,255] name="id"
                  attributes[1]: JSXSpreadAttribute[257,266]
                    argument: Identifier[261,265] name="item"
                  attributes[2]: JSXAttribute[267,283]
                    name: JSXIdentifier[267,271] name="name"
                    value: JSXExpressionContainer[272,283]
                      expression: MemberExpression[273,282]
                        object: Identifier[273,277] name="item"
                        property: Identifier[278,282] name="name"
                  attributes[3]: JSXAttribute[284,302]
                    name: JSXIdentifier[284,295] name="description"
                    value: Literal[296,302] value="long" raw="\"long\""
        closingElement: JSXClosingElement[307,312]
          name: JSXIdentifier[309,311] name="ul"
  body[3]: VariableDeclaration[314,368] kind="const"
    declarations: VariableDeclarator[320,367]
      id: Identifier[320,327] name="chained"
      init: JSXElement[330,367]
        openingElement: JSXOpeningElement[330,334]
          name: JSXIdentifier[331,333] name="ul"
        children: JSXExpressionContainer[334,362]
          expression: ChainExpression[335,361]
            expression: CallExpression[335,361]
              callee: MemberExpression[335,345] optional
                object: Identifier[335,340] name="items"
                property: Identifier[342,345] name="map"
              arguments: ArrowFunctionExpression[346,360] expression
                params: Identifier[346,350] name="item"
                body: JSXElement[354,360]
                  openingElement: JSXOpeningElement[354,360] selfClosing
                    name: JSXIdentifier[355,357] name="li"
        closingElement: JSXClosingElement[362,367]
          name: JSXIdentifier[364,366] name="ul"
  body[4]: ExpressionStatement[369,477]
    expression: CallExpression[369,476]
      callee: Identifier[369,378] name="useEffect"
      arguments[0]: ArrowFunctionExpression[379,467] expression
        body: JSXElement[385,467]
          openingElement: JSXOpeningElement[385,428]
            name: JSXIdentifier[386,389] name="div"
            attributes: JSXAttribute[390,427]
              name: JSXIdentifier[390,399] name="className"
              value: Literal[400,427] value="an attribute that is long" raw="\"an attribute that is long\""
          children: JSXText[428,461] value="and some text that is long enough" raw="and some text that is long enough"
          closingElement: JSXClosingElement[461,467]
            name: JSXIdentifier[463,466] name="div"
      arguments[1]: ArrayExpression[469,475]
        elements[0]: Identifier[470,471] name="a"
        elements[1]: Identifier[473,474] name="b"
  body[5]: ExpressionStatement[478,577]
    expression: CallExpression[478,576]
      callee: Identifier[478,487] name="useEffect"
      arguments: ArrowFunctionExpression[488,575]
        body: BlockStatement[494,575]
          body: ReturnStatement[496,573]
            argument: JSXElement[503,572]
              openingElement: JSXOpeningElement[503,546]
                name: JSXIdentifier[504,507] name="div"
                attributes: JSXAttribute[508,545]
                  name: JSXIdentifier[508,517] name="className"
                  value: Literal[518,545] value="an attribute that is long" raw="\"an attribute that is long\""
              children: JSXText[546,566] value="and text long enough" raw="and text long enough"
              closingElement: JSXClosingElement[566,572]
                name: JSXIdentifier[568,571] name="div"
  body[6]: VariableDeclaration[578,639] kind="const"
    declarations: VariableDeclarator[584,638]
      id: Identifier[584,592] name="template"
      init: JSXElement[595,638]
        openingElement: JSXOpeningElement[595,606]
          name: JSXIdentifier[596,601] name="style"
          attributes: JSXAttribute[602,605]
            name: JSXIdentifier[602,605] name="jsx"
        children: JSXExpressionContainer[606,630]
          expression: TemplateLiteral[607,629]
            quasis: TemplateElement[608,628] value={"raw":"\n\ta { color: red; }\n","cooked":"\n\ta { color: red; }\n"} tail
        closingElement: JSXClosingElement[630,638]
          name: JSXIdentifier[632,637] name="style"
  body[7]: VariableDeclaration[640,694] kind="const"
    declarations: VariableDeclarator[646,693]
      id: Identifier[646,652] name="tagged"
      init: JSXElement[655,693]
        openingElement: JSXOpeningElement[655,662]
          name: JSXIdentifier[656,661] name="style"
        children: JSXExpressionContainer[662,685]
          expression: TaggedTemplateExpression[663,684]
            tag: Identifier[663,666] name="css"
            quasi: TemplateLiteral[666,684]
              quasis: TemplateElement[667,683] value={"raw":"a { color: red }","cooked":"a { color: red }"} tail
        closingElement: JSXClosingElement[685,693]
          name: JSXIdentifier[687,692] name="style"
  body[8]: VariableDeclaration[695,800] kind="const"
    declarations: VariableDeclarator[701,799]
      id: Identifier[701,706] name="array"
      init: ArrayExpression[709,799]
        elements[0]: JSXElement[710,715]
          openingElement: JSXOpeningElement[710,715] selfClosing
            name: JSXIdentifier[711,712] name="a"
        elements[1]: JSXElement[717,798]
          openingElement: JSXOpeningElement[717,777]
            name: JSXIdentifier[718,727] name="Component"
            attributes[0]: JSXAttribute[728,760]
              name: JSXIdentifier[728,737] name="attribute"
              value: Literal[738,760] value="a value that is long" raw="\"a value that is long\""
            attributes[1]: JSXAttribute[761,776]
              name: JSXIdentifier[761,768] name="another"
              value: JSXExpressionContainer[769,776]
                expression: Identifier[770,775] name="value"
          children: JSXText[777,786] value="some text" raw="some text"
          closingElement: JSXClosingElement[786,798]
            name: JSXIdentifier[788,797] name="Component"
  body[9]: VariableDeclaration[801,887] kind="const"
    declarations: VariableDeclarator[807,886]
      id: Identifier[807,814] name="operand"
      init: JSXElement[817,886]
        openingElement: JSXOpeningElement[817,820]
          name: JSXIdentifier[818,819] name="a"
        children[0]: JSXExpressionContainer[820,825]
          expression: MemberExpression[821,824]
            object: Identifier[821,822] name="b"
            property: Identifier[823,824] name="c"
        children[1]: JSXExpressionContainer[825,832]
          expression: BinaryExpression[826,831] operator="+"
            left: Identifier[826,827] name="d"
            right: Identifier[830,831] name="e"
        children[2]: JSXExpressionContainer[832,841]
          expression: AwaitExpression[833,840]
            argument: Identifier[839,840] name="f"
        children[3]: JSXExpressionContainer[841,856]
          expression: AwaitExpression[842,855]
            argument: JSXElement[849,854]
              openingElement: JSXOpeningElement[849,854] selfClosing
                name: JSXIdentifier[850,851] name="g"
        children[4]: JSXExpressionContainer[856,860]
          expression: UnaryExpression[857,859] prefix operator="!"
            argument: Identifier[858,859] name="h"
        children[5]: JSXExpressionContainer[860,869]
          expression: NewExpression[861,868]
            callee: Identifier[865,866] name="I"
        children[6]: JSXExpressionContainer[869,882]
          expression: ImportExpression[870,881]
            source: Literal[877,880] value="j" raw="\"j\""
        closingElement: JSXClosingElement[882,886]
          name: JSXIdentifier[884,885] name="a"
  body[10]: VariableDeclaration[888,994] kind="const"
    declarations: VariableDeclarator[894,993]
      id: Identifier[894,900] name="object"
      init: ObjectExpression[903,993]
        properties: Property[905,991] kind="init"
          key: Identifier[905,908] name="key"
          value: JSXElement[910,991]
            openingElement: JSXOpeningElement[910,970]
              name: JSXIdentifier[911,920] name="Component"
              attributes[0]: JSXAttribute[921,953]
                name: JSXIdentifier[921,930] name="attribute"
                value: Literal[931,953] value="a value that is long" raw="\"a value that is long\""
              attributes[1]: JSXAttribute[954,969]
                name: JSXIdentifier[954,961] name="another"
                value: JSXExpressionContainer[962,969]
                  expression: Identifier[963,968] name="value"
            children: JSXText[970,979] value="some text" raw="some text"
            closingElement: JSXClosingElement[979,991]
              name: JSXIdentifier[981,990] name="Component"
  body[11]: VariableDeclaration[995,1037] kind="const"
    declarations: VariableDeclarator[1001,1036]
      id: Identifier[1001,1009] name="verbatim"
      init: JSXElement[1012,1036]
        openingElement: JSXOpeningElement[1012,1015]
          name: JSXIdentifier[1013,1014] name="a"
        children[0]: JSXText[1015,1019] value=" \nb " raw=" \nb "
        children[1]: JSXElement[1019,1032]
          openingElement: JSXOpeningElement[1019,1032] selfClosing
            name: JSXIdentifier[1020,1021] name="c"
            attributes: JSXAttribute[1022,1029]
              name: JSXIdentifier[1022,1023] name="d"
              value: Literal[1024,1029] value="e\nf" raw="\"e\nf\""
        closingElement: JSXClosingElement[1032,1036]
          name: JSXIdentifier[1034,1035] name="a"
```

## prints {"mode":"beautify"}: code

```
const words = (
  <p>
    some text that is long enough to take more than one line, {name}, with{" "}
    <b>bold</b> words. The end
  </p>
);
const mapped = (
  <ul>
    {items.map((item) => (
      <li key={item.id}>{item.name}</li>
    ))}
  </ul>
);
const long = (
  <ul>
    {items.map((item) => (
      <Item key={item.id} {...item} name={item.name} description="long" />
    ))}
  </ul>
);
const chained = (
  <ul>
    {items?.map((item) => (
      <li />
    ))}
  </ul>
);
useEffect(
  () => (
    <div className="an attribute that is long">
      and some text that is long enough
    </div>
  ),
  [a, b]
);
useEffect(() => (
  <div className="an attribute that is long">and text long enough</div>
));
const template = <style jsx>{`
	a { color: red; }
`}</style>;
const tagged = <style>{css`a { color: red }`}</style>;
const array = [
  <a />,
  <Component attribute="a value that is long" another={value}>
    some text
  </Component>
];
const operand = (
  <a>
    {b.c}
    {d + e}
    {await f}
    {await (<g />)}
    {!h}
    {new I()}
    {import("j")}
  </a>
);
const object = {
  key: (
    <Component attribute="a value that is long" another={value}>
      some text
    </Component>
  ),
};
const verbatim = (
  <a> 
b <c
    d="e
f"
  /></a>
);
```

## prints {"mode":"minify"}: code

```
const words=<p>some text that is long enough to take more than one line, {name}, with <b>bold</b> words. The end</p>;const mapped=<ul>{items.map(item=><li key={item.id}>{item.name}</li>)}</ul>;const long=<ul>{items.map(item=><Item key={item.id}{...item}name={item.name}description="long"/>)}</ul>;const chained=<ul>{items?.map(item=><li/>)}</ul>;useEffect(()=><div className="an attribute that is long">and some text that is long enough</div>,[a,b]);useEffect(()=><div className="an attribute that is long">and text long enough</div>);const template=<style jsx>{`\n\ta { color: red; }\n`}</style>;const tagged=<style>{css`a { color: red }`}</style>;const array=[<a/>,<Component attribute="a value that is long"another={value}>some text</Component>];const operand=<a>{b.c}{d+e}{await f}{await(<g/>)}{!h}{new I}{import("j")}</a>;const object={key:<Component attribute="a value that is long"another={value}>some text</Component>};const verbatim=<a> 
b <c d="e
f"/></a>;
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const words =
  /*#__PURE__*/_jsxs("p", {
    children: [
      "some text that is long enough to take more than one line, ",
      name,
      ", with ",
      /*#__PURE__*/_jsx("b", { children: "bold" }),
      " words. The end"
    ],
  });
const mapped =
  /*#__PURE__*/_jsx("ul", {
    children: items.map(
      (item) => /*#__PURE__*/_jsx("li", { children: item.name }, item.id)
    ),
  });
const long =
  /*#__PURE__*/_jsx("ul", {
    children: items.map(
      (item) => /*#__PURE__*/_jsx(
        Item,
        { ...item, name: item.name, description: "long" },
        item.id
      )
    ),
  });
const chained =
  /*#__PURE__*/_jsx("ul", {
    children: items?.map((item) => /*#__PURE__*/_jsx("li", {})),
  });
useEffect(
  () => /*#__PURE__*/_jsx("div", {
    className: "an attribute that is long",
    children: "and some text that is long enough",
  }),
  [a, b]
);
useEffect(
  () => /*#__PURE__*/_jsx("div", {
    className: "an attribute that is long",
    children: "and text long enough",
  })
);
const template = /*#__PURE__*/_jsx("style", { jsx: true, children: `
	a { color: red; }
` });
const tagged = /*#__PURE__*/_jsx("style", { children: css`a { color: red }` });
const array = [
  /*#__PURE__*/_jsx("a", {}),
  /*#__PURE__*/_jsx(Component, {
    attribute: "a value that is long",
    another: value,
    children: "some text",
  })
];
const operand =
  /*#__PURE__*/_jsxs("a", {
    children: [
      b.c,
      d + e,
      await f,
      await /*#__PURE__*/_jsx("g", {}),
      !h,
      new I(),
      import("j")
    ],
  });
const object = {
  key: /*#__PURE__*/_jsx(Component, {
    attribute: "a value that is long",
    another: value,
    children: "some text",
  }),
};
const verbatim =
  /*#__PURE__*/_jsxs("a", {
    children: ["  b ", /*#__PURE__*/_jsx("c", { d: "e\nf" })],
  });
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
const words=/*#__PURE__*/React.createElement("p",null,"some text that is long enough to take more than one line, ",name,", with ",/*#__PURE__*/React.createElement("b",null,"bold")," words. The end");const mapped=/*#__PURE__*/React.createElement("ul",null,items.map(item=>/*#__PURE__*/React.createElement("li",{key:item.id},item.name)));const long=/*#__PURE__*/React.createElement("ul",null,items.map(item=>/*#__PURE__*/React.createElement(Item,{key:item.id,...item,name:item.name,description:"long"})));const chained=/*#__PURE__*/React.createElement("ul",null,items?.map(item=>/*#__PURE__*/React.createElement("li",null)));useEffect(()=>/*#__PURE__*/React.createElement("div",{className:"an attribute that is long"},"and some text that is long enough"),[a,b]);useEffect(()=>/*#__PURE__*/React.createElement("div",{className:"an attribute that is long"},"and text long enough"));const template=/*#__PURE__*/React.createElement("style",{jsx:true},`\n\ta { color: red; }\n`);const tagged=/*#__PURE__*/React.createElement("style",null,css`a { color: red }`);const array=[/*#__PURE__*/React.createElement("a",null),/*#__PURE__*/React.createElement(Component,{attribute:"a value that is long",another:value},"some text")];const operand=/*#__PURE__*/React.createElement("a",null,b.c,d+e,await f,await/*#__PURE__*/React.createElement("g",null),!h,new I,import("j"));const object={key:/*#__PURE__*/React.createElement(Component,{attribute:"a value that is long",another:value},"some text")};const verbatim=/*#__PURE__*/React.createElement("a",null,"  b ",/*#__PURE__*/React.createElement("c",{d:"e\nf"}));
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
import{jsxDEV as _jsxDEV}from"react/jsx-dev-runtime";const words=/*#__PURE__*/_jsxDEV("p",{children:["some text that is long enough to take more than one line, ",name,", with ",/*#__PURE__*/_jsxDEV("b",{children:"bold"},void 0,false)," words. The end"]},void 0,true);const mapped=/*#__PURE__*/_jsxDEV("ul",{children:items.map(item=>/*#__PURE__*/_jsxDEV("li",{children:item.name},item.id,false))},void 0,false);const long=/*#__PURE__*/_jsxDEV("ul",{children:items.map(item=>/*#__PURE__*/_jsxDEV(Item,{...item,name:item.name,description:"long"},item.id,false))},void 0,false);const chained=/*#__PURE__*/_jsxDEV("ul",{children:items?.map(item=>/*#__PURE__*/_jsxDEV("li",{},void 0,false))},void 0,false);useEffect(()=>/*#__PURE__*/_jsxDEV("div",{className:"an attribute that is long",children:"and some text that is long enough"},void 0,false),[a,b]);useEffect(()=>/*#__PURE__*/_jsxDEV("div",{className:"an attribute that is long",children:"and text long enough"},void 0,false));const template=/*#__PURE__*/_jsxDEV("style",{jsx:true,children:`\n\ta { color: red; }\n`},void 0,false);const tagged=/*#__PURE__*/_jsxDEV("style",{children:css`a { color: red }`},void 0,false);const array=[/*#__PURE__*/_jsxDEV("a",{},void 0,false),/*#__PURE__*/_jsxDEV(Component,{attribute:"a value that is long",another:value,children:"some text"},void 0,false)];const operand=/*#__PURE__*/_jsxDEV("a",{children:[b.c,d+e,await f,await/*#__PURE__*/_jsxDEV("g",{},void 0,false),!h,new I,import("j")]},void 0,true);const object={key:/*#__PURE__*/_jsxDEV(Component,{attribute:"a value that is long",another:value,children:"some text"},void 0,false)};const verbatim=/*#__PURE__*/_jsxDEV("a",{children:["  b ",/*#__PURE__*/_jsxDEV("c",{d:"e\nf"},void 0,false)]},void 0,true);
```
