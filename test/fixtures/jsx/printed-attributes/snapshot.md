## parses: tree

```
Program[0,758] sourceType="module"
  body[0]: VariableDeclaration[0,95] kind="const"
    declarations: VariableDeclarator[6,94]
      id: Identifier[6,12] name="quotes"
      init: JSXElement[15,94]
        openingElement: JSXOpeningElement[15,94] selfClosing
          name: JSXIdentifier[16,17] name="a"
          attributes[0]: JSXAttribute[18,23]
            name: JSXIdentifier[18,19] name="b"
            value: Literal[20,23] value="'" raw="\"'\""
          attributes[1]: JSXAttribute[24,29]
            name: JSXIdentifier[24,25] name="c"
            value: Literal[26,29] value="\"" raw="'\"'"
          attributes[2]: JSXAttribute[30,47]
            name: JSXIdentifier[30,31] name="d"
            value: Literal[32,47] value="\"\"'" raw="\"&quot;&quot;'\""
          attributes[3]: JSXAttribute[48,59]
            name: JSXIdentifier[48,49] name="e"
            value: Literal[50,59] value="'\"" raw="'&apos;\"'"
          attributes[4]: JSXAttribute[60,70]
            name: JSXIdentifier[60,61] name="f"
            value: Literal[62,70] value="\"'" raw="'\"&#39;'"
          attributes[5]: JSXAttribute[71,84]
            name: JSXIdentifier[71,72] name="g"
            value: Literal[73,84] value="it's" raw="\"it&apos;s\""
          attributes[6]: JSXAttribute[85,91]
            name: JSXIdentifier[85,86] name="h"
            value: Literal[87,91] value="\\\\" raw="\"\\\\\""
  body[1]: VariableDeclaration[96,136] kind="const"
    declarations: VariableDeclarator[102,135]
      id: Identifier[102,107] name="names"
      init: JSXElement[110,135]
        openingElement: JSXOpeningElement[110,135] selfClosing
          name: JSXIdentifier[111,112] name="a"
          attributes[0]: JSXAttribute[113,115]
            name: JSXIdentifier[113,115] name="b-"
          attributes[1]: JSXAttribute[116,118]
            name: JSXIdentifier[116,118] name="c-"
          attributes[2]: JSXSpreadAttribute[119,125]
            argument: Identifier[123,124] name="d"
          attributes[3]: JSXAttribute[126,132]
            name: JSXIdentifier[126,128] name="e-"
            value: JSXExpressionContainer[129,132]
              expression: Identifier[130,131] name="f"
  body[2]: VariableDeclaration[137,191] kind="const"
    declarations: VariableDeclarator[143,190]
      id: Identifier[143,149] name="commas"
      init: JSXElement[152,190]
        openingElement: JSXOpeningElement[152,178]
          name: JSXIdentifier[153,154] name="a"
          attributes[0]: JSXAttribute[155,165]
            name: JSXIdentifier[155,156] name="b"
            value: JSXExpressionContainer[157,165]
              expression: SequenceExpression[159,163]
                expressions[0]: Identifier[159,160] name="c"
                expressions[1]: Identifier[162,163] name="d"
          attributes[1]: JSXSpreadAttribute[166,177]
            argument: SequenceExpression[171,175]
              expressions[0]: Identifier[171,172] name="e"
              expressions[1]: Identifier[174,175] name="f"
        children: JSXExpressionContainer[178,186]
          expression: SequenceExpression[180,184]
            expressions[0]: Identifier[180,181] name="g"
            expressions[1]: Identifier[183,184] name="h"
        closingElement: JSXClosingElement[186,190]
          name: JSXIdentifier[188,189] name="a"
  body[3]: VariableDeclaration[192,289] kind="const"
    declarations: VariableDeclarator[198,288]
      id: Identifier[198,202] name="long"
      init: JSXElement[205,288]
        openingElement: JSXOpeningElement[205,288] selfClosing
          name: JSXIdentifier[206,215] name="Component"
          attributes[0]: JSXAttribute[216,248]
            name: JSXIdentifier[216,225] name="attribute"
            value: Literal[226,248] value="a value that is long" raw="\"a value that is long\""
          attributes[1]: JSXAttribute[249,264]
            name: JSXIdentifier[249,256] name="another"
            value: JSXExpressionContainer[257,264]
              expression: Identifier[258,263] name="value"
          attributes[2]: JSXSpreadAttribute[265,280]
            argument: Identifier[269,279] name="properties"
          attributes[3]: JSXAttribute[281,285]
            name: JSXIdentifier[281,285] name="last"
  body[4]: VariableDeclaration[290,397] kind="const"
    declarations: VariableDeclarator[296,396]
      id: Identifier[296,302] name="string"
      init: JSXElement[305,396]
        openingElement: JSXOpeningElement[305,396] selfClosing
          name: JSXIdentifier[306,307] name="a"
          attributes: JSXAttribute[308,393]
            name: JSXIdentifier[308,317] name="className"
            value: Literal[318,393] value="one attribute that is a string stays on the line of its tag, however long" raw="\"one attribute that is a string stays on the line of its tag, however long\""
  body[5]: VariableDeclaration[398,498] kind="const"
    declarations: VariableDeclarator[404,497]
      id: Identifier[404,411] name="closing"
      init: JSXElement[414,497]
        openingElement: JSXOpeningElement[414,481]
          name: JSXIdentifier[415,424] name="Component"
          attributes[0]: JSXAttribute[425,442]
            name: JSXIdentifier[425,434] name="attribute"
            value: JSXExpressionContainer[435,442]
              expression: Identifier[436,441] name="value"
          attributes[1]: JSXAttribute[443,480]
            name: JSXIdentifier[443,450] name="another"
            value: Literal[451,480] value="a value that is long enough" raw="\"a value that is long enough\""
        children: JSXText[481,485] value="text" raw="text"
        closingElement: JSXClosingElement[485,497]
          name: JSXIdentifier[487,496] name="Component"
  body[6]: VariableDeclaration[499,629] kind="const"
    declarations: VariableDeclarator[505,628]
      id: Identifier[505,511] name="values"
      init: JSXElement[514,628]
        openingElement: JSXOpeningElement[514,628] selfClosing
          name: JSXIdentifier[515,516] name="a"
          attributes[0]: JSXAttribute[517,594]
            name: JSXIdentifier[517,518] name="b"
            value: JSXExpressionContainer[519,594]
              expression: LogicalExpression[520,593] operator="&&"
                left: LogicalExpression[520,583] operator="&&"
                  left: LogicalExpression[520,572] operator="&&"
                    left: LogicalExpression[520,563] operator="&&"
                      left: LogicalExpression[520,554] operator="&&"
                        left: LogicalExpression[520,544] operator="&&"
                          left: LogicalExpression[520,535] operator="&&"
                            left: Identifier[520,525] name="first"
                            right: Identifier[529,535] name="second"
                          right: Identifier[539,544] name="third"
                        right: Identifier[548,554] name="fourth"
                      right: Identifier[558,563] name="fifth"
                    right: Identifier[567,572] name="sixth"
                  right: Identifier[576,583] name="seventh"
                right: Identifier[587,593] name="eighth"
          attributes[1]: JSXAttribute[595,604]
            name: JSXIdentifier[595,596] name="c"
            value: JSXExpressionContainer[597,604]
              expression: MemberExpression[598,603]
                object: MemberExpression[598,601]
                  object: Identifier[598,599] name="a"
                  property: Identifier[600,601] name="b"
                property: Identifier[602,603] name="c"
          attributes[2]: JSXAttribute[605,625]
            name: JSXIdentifier[605,606] name="d"
            value: JSXExpressionContainer[607,625]
              expression: ConditionalExpression[608,624]
                test: Identifier[608,609] name="x"
                consequent: JSXElement[612,617]
                  openingElement: JSXOpeningElement[612,617] selfClosing
                    name: JSXIdentifier[613,614] name="b"
                alternate: Literal[620,624] raw="null"
  body[7]: VariableDeclaration[630,757] kind="const"
    declarations: VariableDeclarator[636,756]
      id: Identifier[636,641] name="calls"
      init: JSXElement[644,756]
        openingElement: JSXOpeningElement[644,756] selfClosing
          name: JSXIdentifier[645,646] name="a"
          attributes[0]: JSXAttribute[647,668]
            name: JSXIdentifier[647,648] name="b"
            value: JSXExpressionContainer[649,668]
              expression: ArrowFunctionExpression[650,667]
                body: BlockStatement[656,667]
                  body: ExpressionStatement[658,665]
                    expression: CallExpression[658,664]
                      callee: Identifier[658,662] name="call"
          attributes[1]: JSXAttribute[669,696]
            name: JSXIdentifier[669,670] name="c"
            value: JSXExpressionContainer[671,696]
              expression: FunctionExpression[672,695]
                body: BlockStatement[684,695]
                  body: ExpressionStatement[686,693]
                    expression: CallExpression[686,692]
                      callee: Identifier[686,690] name="call"
          attributes[2]: JSXAttribute[697,704]
            name: JSXIdentifier[697,698] name="d"
            value: JSXExpressionContainer[699,704]
              expression: ArrayExpression[700,703]
                elements: Literal[701,702] value=1 raw="1"
          attributes[3]: JSXAttribute[705,714]
            name: JSXIdentifier[705,706] name="e"
            value: JSXExpressionContainer[707,714]
              expression: ObjectExpression[708,713]
                properties: Property[710,711] shorthand kind="init"
                  key: Identifier[710,711] name="f"
                  value: Identifier[710,711] name="f"
          attributes[4]: JSXAttribute[715,726]
            name: JSXIdentifier[715,716] name="g"
            value: JSXExpressionContainer[717,726]
              expression: AwaitExpression[718,725]
                argument: Identifier[724,725] name="h"
          attributes[5]: JSXAttribute[727,734]
            name: JSXIdentifier[727,728] name="i"
            value: JSXExpressionContainer[729,734]
              expression: TemplateLiteral[730,733]
                quasis: TemplateElement[731,732] value={"raw":"j","cooked":"j"} tail
          attributes[6]: JSXAttribute[735,744]
            name: JSXIdentifier[735,736] name="k"
            value: JSXExpressionContainer[737,744]
              expression: ChainExpression[738,743]
                expression: CallExpression[738,743] optional
                  callee: Identifier[738,739] name="l"
          attributes[7]: JSXAttribute[745,753]
            name: JSXIdentifier[745,746] name="m"
            value: JSXExpressionContainer[747,753]
              expression: TaggedTemplateExpression[748,752]
                tag: Identifier[748,749] name="n"
                quasi: TemplateLiteral[749,752]
                  quasis: TemplateElement[750,751] value={"raw":"o","cooked":"o"} tail
```

## prints {"mode":"beautify"}: code

```
const quotes = (
  <a b="'" c='"' d='""&apos;' e="'&quot;" f='"&#39;' g="it's" h="\\" />
);
const names = <a b- c- {...d} e-={f} />;
const commas = (
  <a b={(c, d)} {...(e, f)}>
    {(g, h)}
  </a>
);
const long = (
  <Component
    attribute="a value that is long"
    another={value}
    {...properties}
    last
  />
);
const string = (
  <a className="one attribute that is a string stays on the line of its tag, however long" />
);
const closing = (
  <Component attribute={value} another="a value that is long enough">
    text
  </Component>
);
const values = (
  <a
    b={
      first && second && third && fourth && fifth && sixth && seventh && eighth
    }
    c={a.b.c}
    d={x ? <b /> : null}
  />
);
const calls = (
  <a
    b={() => {
      call();
    }}
    c={function () {
      call();
    }}
    d={[1]}
    e={{ f: f }}
    g={await h}
    i={`j`}
    k={l?.()}
    m={n`o`}
  />
);
```

## prints {"mode":"minify"}: code

```
const quotes=<a b="'"c='"'d='""&apos;'e="'&quot;"f='"&#39;'g="it's"h="\\"/>;const names=<a b- c- {...d}e-={f}/>;const commas=<a b={(c,d)}{...(e,f)}>{(g,h)}</a>;const long=<Component attribute="a value that is long"another={value}{...properties}last/>;const string=<a className="one attribute that is a string stays on the line of its tag, however long"/>;const closing=<Component attribute={value}another="a value that is long enough">text</Component>;const values=<a b={first&&second&&third&&fourth&&fifth&&sixth&&seventh&&eighth}c={a.b.c}d={x?<b/>:null}/>;const calls=<a b={()=>{call()}}c={function(){call()}}d={[1]}e={{f:f}}g={await h}i={`j`}k={l?.()}m={n`o`}/>;
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
import { jsx as _jsx } from "react/jsx-runtime";
const quotes =
  /*#__PURE__*/_jsx("a", {
    b: "'",
    c: '"',
    d: '""\'',
    e: "'\"",
    f: "\"'",
    g: "it's",
    h: "\\\\",
  });
const names = /*#__PURE__*/_jsx("a", { "b-": true, "c-": true, ...d, "e-": f });
const commas =
  /*#__PURE__*/_jsx("a", { b: (c, d), ...(e, f), children: (g, h) });
const long =
  /*#__PURE__*/_jsx(Component, {
    attribute: "a value that is long",
    another: value,
    ...properties,
    last: true,
  });
const string =
  /*#__PURE__*/_jsx("a", {
    className: "one attribute that is a string stays on the line of its tag, however long",
  });
const closing =
  /*#__PURE__*/_jsx(Component, {
    attribute: value,
    another: "a value that is long enough",
    children: "text",
  });
const values =
  /*#__PURE__*/_jsx("a", {
    b: first && second && third && fourth && fifth && sixth && seventh &&
      eighth,
    c: a.b.c,
    d: x ? /*#__PURE__*/_jsx("b", {}) : null,
  });
const calls =
  /*#__PURE__*/_jsx("a", {
    b: () => {
      call();
    },
    c: function () {
      call();
    },
    d: [1],
    e: { f: f },
    g: await h,
    i: `j`,
    k: l?.(),
    m: n`o`,
  });
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
const quotes=/*#__PURE__*/React.createElement("a",{b:"'",c:'"',d:'""\'',e:"'\"",f:"\"'",g:"it's",h:"\\\\"});const names=/*#__PURE__*/React.createElement("a",{"b-":true,"c-":true,...d,"e-":f});const commas=/*#__PURE__*/React.createElement("a",{b:(c,d),...(e,f)},(g,h));const long=/*#__PURE__*/React.createElement(Component,{attribute:"a value that is long",another:value,...properties,last:true});const string=/*#__PURE__*/React.createElement("a",{className:"one attribute that is a string stays on the line of its tag, however long"});const closing=/*#__PURE__*/React.createElement(Component,{attribute:value,another:"a value that is long enough"},"text");const values=/*#__PURE__*/React.createElement("a",{b:first&&second&&third&&fourth&&fifth&&sixth&&seventh&&eighth,c:a.b.c,d:x?/*#__PURE__*/React.createElement("b",null):null});const calls=/*#__PURE__*/React.createElement("a",{b:()=>{call()},c:function(){call()},d:[1],e:{f:f},g:await h,i:`j`,k:l?.(),m:n`o`});
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
import{jsxDEV as _jsxDEV}from"react/jsx-dev-runtime";const quotes=/*#__PURE__*/_jsxDEV("a",{b:"'",c:'"',d:'""\'',e:"'\"",f:"\"'",g:"it's",h:"\\\\"},void 0,false);const names=/*#__PURE__*/_jsxDEV("a",{"b-":true,"c-":true,...d,"e-":f},void 0,false);const commas=/*#__PURE__*/_jsxDEV("a",{b:(c,d),...(e,f),children:(g,h)},void 0,false);const long=/*#__PURE__*/_jsxDEV(Component,{attribute:"a value that is long",another:value,...properties,last:true},void 0,false);const string=/*#__PURE__*/_jsxDEV("a",{className:"one attribute that is a string stays on the line of its tag, however long"},void 0,false);const closing=/*#__PURE__*/_jsxDEV(Component,{attribute:value,another:"a value that is long enough",children:"text"},void 0,false);const values=/*#__PURE__*/_jsxDEV("a",{b:first&&second&&third&&fourth&&fifth&&sixth&&seventh&&eighth,c:a.b.c,d:x?/*#__PURE__*/_jsxDEV("b",{},void 0,false):null},void 0,false);const calls=/*#__PURE__*/_jsxDEV("a",{b:()=>{call()},c:function(){call()},d:[1],e:{f:f},g:await h,i:`j`,k:l?.(),m:n`o`},void 0,false);
```
