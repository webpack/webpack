## parses: tree

```
Program[0,1281] sourceType="module"
  body[0]: VariableDeclaration[0,32] kind="const"
    declarations: VariableDeclarator[6,31]
      id: Identifier[6,11] name="short"
      init: ConditionalExpression[14,31]
        test: Identifier[14,15] name="a"
        consequent: JSXElement[18,23]
          openingElement: JSXOpeningElement[18,23] selfClosing
            name: JSXIdentifier[19,20] name="b"
        alternate: JSXElement[26,31]
          openingElement: JSXOpeningElement[26,31] selfClosing
            name: JSXIdentifier[27,28] name="c"
  body[1]: VariableDeclaration[33,132] kind="const"
    declarations: VariableDeclarator[39,131]
      id: Identifier[39,43] name="both"
      init: ConditionalExpression[46,131]
        test: Identifier[46,55] name="condition"
        consequent: JSXElement[58,91]
          openingElement: JSXOpeningElement[58,91] selfClosing
            name: JSXIdentifier[59,68] name="Component"
            attributes: JSXAttribute[69,88]
              name: JSXIdentifier[69,78] name="attribute"
              value: Literal[79,88] value="a value" raw="\"a value\""
        alternate: JSXElement[94,131]
          openingElement: JSXOpeningElement[94,131] selfClosing
            name: JSXIdentifier[95,102] name="Another"
            attributes: JSXAttribute[103,128]
              name: JSXIdentifier[103,112] name="attribute"
              value: Literal[113,128] value="another value" raw="\"another value\""
  body[2]: VariableDeclaration[133,232] kind="const"
    declarations: VariableDeclarator[139,231]
      id: Identifier[139,146] name="nothing"
      init: ConditionalExpression[149,231]
        test: Identifier[149,158] name="condition"
        consequent: JSXElement[161,224]
          openingElement: JSXOpeningElement[161,208]
            name: JSXIdentifier[162,171] name="Component"
            attributes[0]: JSXAttribute[172,191]
              name: JSXIdentifier[172,181] name="attribute"
              value: Literal[182,191] value="a value" raw="\"a value\""
            attributes[1]: JSXAttribute[192,207]
              name: JSXIdentifier[192,199] name="another"
              value: JSXExpressionContainer[200,207]
                expression: Identifier[201,206] name="value"
          children: JSXText[208,212] value="text" raw="text"
          closingElement: JSXClosingElement[212,224]
            name: JSXIdentifier[214,223] name="Component"
        alternate: Literal[227,231] raw="null"
  body[3]: VariableDeclaration[233,336] kind="const"
    declarations: VariableDeclarator[239,335]
      id: Identifier[239,245] name="absent"
      init: ConditionalExpression[248,335]
        test: Identifier[248,257] name="condition"
        consequent: Identifier[260,269] name="undefined"
        alternate: JSXElement[272,335]
          openingElement: JSXOpeningElement[272,319]
            name: JSXIdentifier[273,282] name="Component"
            attributes[0]: JSXAttribute[283,302]
              name: JSXIdentifier[283,292] name="attribute"
              value: Literal[293,302] value="a value" raw="\"a value\""
            attributes[1]: JSXAttribute[303,318]
              name: JSXIdentifier[303,310] name="another"
              value: JSXExpressionContainer[311,318]
                expression: Identifier[312,317] name="value"
          children: JSXText[319,323] value="text" raw="text"
          closingElement: JSXClosingElement[323,335]
            name: JSXIdentifier[325,334] name="Component"
  body[4]: VariableDeclaration[337,453] kind="const"
    declarations: VariableDeclarator[343,452]
      id: Identifier[343,348] name="chain"
      init: ConditionalExpression[351,452]
        test: Identifier[351,356] name="first"
        consequent: JSXElement[359,392]
          openingElement: JSXOpeningElement[359,392] selfClosing
            name: JSXIdentifier[360,369] name="Component"
            attributes: JSXAttribute[370,389]
              name: JSXIdentifier[370,379] name="attribute"
              value: Literal[380,389] value="a value" raw="\"a value\""
        alternate: ConditionalExpression[395,452]
          test: Identifier[395,401] name="second"
          consequent: JSXElement[404,441]
            openingElement: JSXOpeningElement[404,441] selfClosing
              name: JSXIdentifier[405,412] name="Another"
              attributes: JSXAttribute[413,438]
                name: JSXIdentifier[413,422] name="attribute"
                value: Literal[423,438] value="another value" raw="\"another value\""
          alternate: JSXElement[444,452]
            openingElement: JSXOpeningElement[444,452] selfClosing
              name: JSXIdentifier[445,449] name="Last"
  body[5]: VariableDeclaration[454,563] kind="const"
    declarations: VariableDeclarator[460,562]
      id: Identifier[460,464] name="deep"
      init: ConditionalExpression[467,562]
        test: Identifier[467,472] name="first"
        consequent: ConditionalExpression[475,551]
          test: Identifier[475,481] name="second"
          consequent: JSXElement[484,517]
            openingElement: JSXOpeningElement[484,517] selfClosing
              name: JSXIdentifier[485,494] name="Component"
              attributes: JSXAttribute[495,514]
                name: JSXIdentifier[495,504] name="attribute"
                value: Literal[505,514] value="a value" raw="\"a value\""
          alternate: JSXElement[520,551]
            openingElement: JSXOpeningElement[520,551] selfClosing
              name: JSXIdentifier[521,528] name="Another"
              attributes: JSXAttribute[529,548]
                name: JSXIdentifier[529,538] name="attribute"
                value: Literal[539,548] value="another" raw="\"another\""
        alternate: Literal[554,562] value="string" raw="\"string\""
  body[6]: VariableDeclaration[564,673] kind="const"
    declarations: VariableDeclarator[570,672]
      id: Identifier[570,576] name="tested"
      init: ConditionalExpression[579,672]
        test: JSXElement[579,612]
          openingElement: JSXOpeningElement[579,612] selfClosing
            name: JSXIdentifier[580,589] name="Component"
            attributes: JSXAttribute[590,609]
              name: JSXIdentifier[590,599] name="attribute"
              value: Literal[600,609] value="a value" raw="\"a value\""
        consequent: Literal[615,645] value="a string that is long enough" raw="\"a string that is long enough\""
        alternate: Literal[648,672] value="another string of this" raw="\"another string of this\""
  body[7]: VariableDeclaration[674,767] kind="const"
    declarations: VariableDeclarator[680,766]
      id: Identifier[680,687] name="logical"
      init: LogicalExpression[690,766] operator="&&"
        left: Identifier[690,699] name="condition"
        right: JSXElement[703,766]
          openingElement: JSXOpeningElement[703,750]
            name: JSXIdentifier[704,713] name="Component"
            attributes[0]: JSXAttribute[714,733]
              name: JSXIdentifier[714,723] name="attribute"
              value: Literal[724,733] value="a value" raw="\"a value\""
            attributes[1]: JSXAttribute[734,749]
              name: JSXIdentifier[734,741] name="another"
              value: JSXExpressionContainer[742,749]
                expression: Identifier[743,748] name="value"
          children: JSXText[750,754] value="text" raw="text"
          closingElement: JSXClosingElement[754,766]
            name: JSXIdentifier[756,765] name="Component"
  body[8]: VariableDeclaration[768,872] kind="const"
    declarations: VariableDeclarator[774,871]
      id: Identifier[774,781] name="chained"
      init: LogicalExpression[784,871] operator="&&"
        left: LogicalExpression[784,804] operator="&&"
          left: Identifier[784,793] name="condition"
          right: Identifier[797,804] name="another"
        right: JSXElement[808,871]
          openingElement: JSXOpeningElement[808,855]
            name: JSXIdentifier[809,818] name="Component"
            attributes[0]: JSXAttribute[819,838]
              name: JSXIdentifier[819,828] name="attribute"
              value: Literal[829,838] value="a value" raw="\"a value\""
            attributes[1]: JSXAttribute[839,854]
              name: JSXIdentifier[839,846] name="another"
              value: JSXExpressionContainer[847,854]
                expression: Identifier[848,853] name="value"
          children: JSXText[855,859] value="text" raw="text"
          closingElement: JSXClosingElement[859,871]
            name: JSXIdentifier[861,870] name="Component"
  body[9]: VariableDeclaration[873,987] kind="const"
    declarations: VariableDeclarator[879,986]
      id: Identifier[879,885] name="longer"
      init: LogicalExpression[888,986] operator="&&"
        left: LogicalExpression[888,977] operator="&&"
          left: LogicalExpression[888,942] operator="&&"
            left: Identifier[888,910] name="aConditionWithLongName"
            right: Identifier[914,942] name="anotherConditionWithLongName"
          right: Identifier[946,977] name="yetAnotherConditionWithLongName"
        right: JSXElement[981,986]
          openingElement: JSXOpeningElement[981,986] selfClosing
            name: JSXIdentifier[982,983] name="b"
  body[10]: VariableDeclaration[988,1090] kind="const"
    declarations: VariableDeclarator[994,1089]
      id: Identifier[994,999] name="mixed"
      init: LogicalExpression[1002,1089] operator="||"
        left: Identifier[1002,1011] name="condition"
        right: LogicalExpression[1015,1089] operator="&&"
          left: Identifier[1015,1022] name="another"
          right: JSXElement[1026,1089]
            openingElement: JSXOpeningElement[1026,1073]
              name: JSXIdentifier[1027,1036] name="Component"
              attributes[0]: JSXAttribute[1037,1056]
                name: JSXIdentifier[1037,1046] name="attribute"
                value: Literal[1047,1056] value="a value" raw="\"a value\""
              attributes[1]: JSXAttribute[1057,1072]
                name: JSXIdentifier[1057,1064] name="another"
                value: JSXExpressionContainer[1065,1072]
                  expression: Identifier[1066,1071] name="value"
            children: JSXText[1073,1077] value="text" raw="text"
            closingElement: JSXClosingElement[1077,1089]
              name: JSXIdentifier[1079,1088] name="Component"
  body[11]: VariableDeclaration[1091,1280] kind="const"
    declarations: VariableDeclarator[1097,1279]
      id: Identifier[1097,1105] name="children"
      init: JSXElement[1108,1279]
        openingElement: JSXOpeningElement[1108,1111]
          name: JSXIdentifier[1109,1110] name="a"
        children[0]: JSXExpressionContainer[1111,1130]
          expression: ConditionalExpression[1112,1129]
            test: Identifier[1112,1113] name="a"
            consequent: JSXElement[1116,1121]
              openingElement: JSXOpeningElement[1116,1121] selfClosing
                name: JSXIdentifier[1117,1118] name="b"
            alternate: JSXElement[1124,1129]
              openingElement: JSXOpeningElement[1124,1129] selfClosing
                name: JSXIdentifier[1125,1126] name="c"
        children[1]: JSXExpressionContainer[1130,1211]
          expression: ConditionalExpression[1131,1210]
            test: Identifier[1131,1140] name="condition"
            consequent: JSXElement[1143,1176]
              openingElement: JSXOpeningElement[1143,1176] selfClosing
                name: JSXIdentifier[1144,1153] name="Component"
                attributes: JSXAttribute[1154,1173]
                  name: JSXIdentifier[1154,1163] name="attribute"
                  value: Literal[1164,1173] value="a value" raw="\"a value\""
            alternate: JSXElement[1179,1210]
              openingElement: JSXOpeningElement[1179,1210] selfClosing
                name: JSXIdentifier[1180,1187] name="Another"
                attributes: JSXAttribute[1188,1207]
                  name: JSXIdentifier[1188,1197] name="attribute"
                  value: Literal[1198,1207] value="another" raw="\"another\""
        children[2]: JSXExpressionContainer[1211,1275]
          expression: LogicalExpression[1212,1274] operator="&&"
            left: Identifier[1212,1221] name="condition"
            right: JSXElement[1225,1274]
              openingElement: JSXOpeningElement[1225,1274] selfClosing
                name: JSXIdentifier[1226,1235] name="Component"
                attributes[0]: JSXAttribute[1236,1255]
                  name: JSXIdentifier[1236,1245] name="attribute"
                  value: Literal[1246,1255] value="a value" raw="\"a value\""
                attributes[1]: JSXAttribute[1256,1271]
                  name: JSXIdentifier[1256,1263] name="another"
                  value: JSXExpressionContainer[1264,1271]
                    expression: Identifier[1265,1270] name="value"
        closingElement: JSXClosingElement[1275,1279]
          name: JSXIdentifier[1277,1278] name="a"
```

## prints {"mode":"beautify"}: code

```
const short = a ? <b /> : <c />;
const both = condition ? (
  <Component attribute="a value" />
) : (
  <Another attribute="another value" />
);
const nothing = condition ? (
  <Component attribute="a value" another={value}>
    text
  </Component>
) : null;
const absent = condition ? undefined : (
  <Component attribute="a value" another={value}>
    text
  </Component>
);
const chain = first ? (
  <Component attribute="a value" />
) : second ? (
  <Another attribute="another value" />
) : (
  <Last />
);
const deep = first ? (
  second ? (
    <Component attribute="a value" />
  ) : (
    <Another attribute="another" />
  )
) : (
  "string"
);
const tested = <Component attribute="a value" /> ? (
  "a string that is long enough"
) : (
  "another string of this"
);
const logical = condition && (
  <Component attribute="a value" another={value}>
    text
  </Component>
);
const chained = condition && another && (
  <Component attribute="a value" another={value}>
    text
  </Component>
);
const longer = aConditionWithLongName && anotherConditionWithLongName &&
  yetAnotherConditionWithLongName && <b />;
const mixed =
  condition ||
  another && (
    <Component attribute="a value" another={value}>
      text
    </Component>
  );
const children = (
  <a>
    {a ? <b /> : <c />}
    {condition ? (
      <Component attribute="a value" />
    ) : (
      <Another attribute="another" />
    )}
    {condition && <Component attribute="a value" another={value} />}
  </a>
);
```

## prints {"mode":"minify"}: code

```
const short=a?<b/>:<c/>;const both=condition?<Component attribute="a value"/>:<Another attribute="another value"/>;const nothing=condition?<Component attribute="a value"another={value}>text</Component>:null;const absent=condition?undefined:<Component attribute="a value"another={value}>text</Component>;const chain=first?<Component attribute="a value"/>:second?<Another attribute="another value"/>:<Last/>;const deep=first?second?<Component attribute="a value"/>:<Another attribute="another"/>:"string";const tested=<Component attribute="a value"/>?"a string that is long enough":"another string of this";const logical=condition&&<Component attribute="a value"another={value}>text</Component>;const chained=condition&&another&&<Component attribute="a value"another={value}>text</Component>;const longer=aConditionWithLongName&&anotherConditionWithLongName&&yetAnotherConditionWithLongName&&<b/>;const mixed=condition||another&&<Component attribute="a value"another={value}>text</Component>;const children=<a>{a?<b/>:<c/>}{condition?<Component attribute="a value"/>:<Another attribute="another"/>}{condition&&<Component attribute="a value"another={value}/>}</a>;
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const short = a ? /*#__PURE__*/_jsx("b", {}) : /*#__PURE__*/_jsx("c", {});
const both =
  condition ? /*#__PURE__*/_jsx(Component, {
    attribute: "a value",
  }) : /*#__PURE__*/_jsx(Another, { attribute: "another value" });
const nothing =
  condition ? /*#__PURE__*/_jsx(Component, {
    attribute: "a value",
    another: value,
    children: "text",
  }) : null;
const absent =
  condition ? undefined : /*#__PURE__*/_jsx(Component, {
    attribute: "a value",
    another: value,
    children: "text",
  });
const chain =
  first ? /*#__PURE__*/_jsx(Component, {
    attribute: "a value",
  }) : second ? /*#__PURE__*/_jsx(Another, {
    attribute: "another value",
  }) : /*#__PURE__*/_jsx(Last, {});
const deep =
  first ? second ? /*#__PURE__*/_jsx(Component, {
    attribute: "a value",
  }) : /*#__PURE__*/_jsx(Another, { attribute: "another" }) : "string";
const tested =
  /*#__PURE__*/_jsx(Component, {
    attribute: "a value",
  }) ? "a string that is long enough" : "another string of this";
const logical =
  condition &&
  /*#__PURE__*/_jsx(Component, {
    attribute: "a value",
    another: value,
    children: "text",
  });
const chained =
  condition && another &&
  /*#__PURE__*/_jsx(Component, {
    attribute: "a value",
    another: value,
    children: "text",
  });
const longer =
  aConditionWithLongName && anotherConditionWithLongName &&
  yetAnotherConditionWithLongName &&
  /*#__PURE__*/_jsx("b", {});
const mixed =
  condition ||
  another &&
    /*#__PURE__*/_jsx(Component, {
      attribute: "a value",
      another: value,
      children: "text",
    });
const children =
  /*#__PURE__*/_jsxs("a", {
    children: [
      a ? /*#__PURE__*/_jsx("b", {}) : /*#__PURE__*/_jsx("c", {}),
      condition ? /*#__PURE__*/_jsx(Component, {
        attribute: "a value",
      }) : /*#__PURE__*/_jsx(Another, { attribute: "another" }),
      condition &&
        /*#__PURE__*/_jsx(Component, { attribute: "a value", another: value })
    ],
  });
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
const short=a?/*#__PURE__*/React.createElement("b",null):/*#__PURE__*/React.createElement("c",null);const both=condition?/*#__PURE__*/React.createElement(Component,{attribute:"a value"}):/*#__PURE__*/React.createElement(Another,{attribute:"another value"});const nothing=condition?/*#__PURE__*/React.createElement(Component,{attribute:"a value",another:value},"text"):null;const absent=condition?undefined:/*#__PURE__*/React.createElement(Component,{attribute:"a value",another:value},"text");const chain=first?/*#__PURE__*/React.createElement(Component,{attribute:"a value"}):second?/*#__PURE__*/React.createElement(Another,{attribute:"another value"}):/*#__PURE__*/React.createElement(Last,null);const deep=first?second?/*#__PURE__*/React.createElement(Component,{attribute:"a value"}):/*#__PURE__*/React.createElement(Another,{attribute:"another"}):"string";const tested=/*#__PURE__*/React.createElement(Component,{attribute:"a value"})?"a string that is long enough":"another string of this";const logical=condition&&/*#__PURE__*/React.createElement(Component,{attribute:"a value",another:value},"text");const chained=condition&&another&&/*#__PURE__*/React.createElement(Component,{attribute:"a value",another:value},"text");const longer=aConditionWithLongName&&anotherConditionWithLongName&&yetAnotherConditionWithLongName&&/*#__PURE__*/React.createElement("b",null);const mixed=condition||another&&/*#__PURE__*/React.createElement(Component,{attribute:"a value",another:value},"text");const children=/*#__PURE__*/React.createElement("a",null,a?/*#__PURE__*/React.createElement("b",null):/*#__PURE__*/React.createElement("c",null),condition?/*#__PURE__*/React.createElement(Component,{attribute:"a value"}):/*#__PURE__*/React.createElement(Another,{attribute:"another"}),condition&&/*#__PURE__*/React.createElement(Component,{attribute:"a value",another:value}));
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
import{jsxDEV as _jsxDEV}from"react/jsx-dev-runtime";const short=a?/*#__PURE__*/_jsxDEV("b",{},void 0,false):/*#__PURE__*/_jsxDEV("c",{},void 0,false);const both=condition?/*#__PURE__*/_jsxDEV(Component,{attribute:"a value"},void 0,false):/*#__PURE__*/_jsxDEV(Another,{attribute:"another value"},void 0,false);const nothing=condition?/*#__PURE__*/_jsxDEV(Component,{attribute:"a value",another:value,children:"text"},void 0,false):null;const absent=condition?undefined:/*#__PURE__*/_jsxDEV(Component,{attribute:"a value",another:value,children:"text"},void 0,false);const chain=first?/*#__PURE__*/_jsxDEV(Component,{attribute:"a value"},void 0,false):second?/*#__PURE__*/_jsxDEV(Another,{attribute:"another value"},void 0,false):/*#__PURE__*/_jsxDEV(Last,{},void 0,false);const deep=first?second?/*#__PURE__*/_jsxDEV(Component,{attribute:"a value"},void 0,false):/*#__PURE__*/_jsxDEV(Another,{attribute:"another"},void 0,false):"string";const tested=/*#__PURE__*/_jsxDEV(Component,{attribute:"a value"},void 0,false)?"a string that is long enough":"another string of this";const logical=condition&&/*#__PURE__*/_jsxDEV(Component,{attribute:"a value",another:value,children:"text"},void 0,false);const chained=condition&&another&&/*#__PURE__*/_jsxDEV(Component,{attribute:"a value",another:value,children:"text"},void 0,false);const longer=aConditionWithLongName&&anotherConditionWithLongName&&yetAnotherConditionWithLongName&&/*#__PURE__*/_jsxDEV("b",{},void 0,false);const mixed=condition||another&&/*#__PURE__*/_jsxDEV(Component,{attribute:"a value",another:value,children:"text"},void 0,false);const children=/*#__PURE__*/_jsxDEV("a",{children:[a?/*#__PURE__*/_jsxDEV("b",{},void 0,false):/*#__PURE__*/_jsxDEV("c",{},void 0,false),condition?/*#__PURE__*/_jsxDEV(Component,{attribute:"a value"},void 0,false):/*#__PURE__*/_jsxDEV(Another,{attribute:"another"},void 0,false),condition&&/*#__PURE__*/_jsxDEV(Component,{attribute:"a value",another:value},void 0,false)]},void 0,true);
```
