## parses: tree

```
Program[0,482] sourceType="module"
  body[0]: VariableDeclaration[0,21] kind="const"
    declarations: VariableDeclarator[6,20]
      id: Identifier[6,10] name="none"
      init: JSXElement[13,20]
        openingElement: JSXOpeningElement[13,16]
          name: JSXIdentifier[14,15] name="a"
        closingElement: JSXClosingElement[16,20]
          name: JSXIdentifier[18,19] name="a"
  body[1]: VariableDeclaration[22,45] kind="const"
    declarations: VariableDeclarator[28,44]
      id: Identifier[28,33] name="blank"
      init: JSXElement[36,44]
        openingElement: JSXOpeningElement[36,39]
          name: JSXIdentifier[37,38] name="a"
        children: JSXText[39,40] value="\n" raw="\n"
        closingElement: JSXClosingElement[40,44]
          name: JSXIdentifier[42,43] name="a"
  body[2]: VariableDeclaration[46,85] kind="const"
    declarations: VariableDeclarator[52,84]
      id: Identifier[52,57] name="empty"
      init: JSXElement[60,84]
        openingElement: JSXOpeningElement[60,63]
          name: JSXIdentifier[61,62] name="a"
        children[0]: JSXExpressionContainer[63,65]
          expression: JSXEmptyExpression[64,64]
        children[1]: JSXExpressionContainer[65,80]
          expression: JSXEmptyExpression[66,79]
        closingElement: JSXClosingElement[80,84]
          name: JSXIdentifier[82,83] name="a"
  body[3]: VariableDeclaration[86,109] kind="const"
    declarations: VariableDeclarator[92,108]
      id: Identifier[92,95] name="one"
      init: JSXElement[98,108]
        openingElement: JSXOpeningElement[98,101]
          name: JSXIdentifier[99,100] name="a"
        children: JSXExpressionContainer[101,104]
          expression: Identifier[102,103] name="b"
        closingElement: JSXClosingElement[104,108]
          name: JSXIdentifier[106,107] name="a"
  body[4]: VariableDeclaration[110,132] kind="const"
    declarations: VariableDeclarator[116,131]
      id: Identifier[116,120] name="text"
      init: JSXElement[123,131]
        openingElement: JSXOpeningElement[123,126]
          name: JSXIdentifier[124,125] name="a"
        children: JSXText[126,127] value="b" raw="b"
        closingElement: JSXClosingElement[127,131]
          name: JSXIdentifier[129,130] name="a"
  body[5]: VariableDeclaration[133,174] kind="const"
    declarations: VariableDeclarator[139,173]
      id: Identifier[139,146] name="several"
      init: JSXElement[149,173]
        openingElement: JSXOpeningElement[149,152]
          name: JSXIdentifier[150,151] name="a"
        children[0]: JSXText[152,153] value="b" raw="b"
        children[1]: JSXExpressionContainer[153,156]
          expression: Identifier[154,155] name="c"
        children[2]: JSXElement[156,161]
          openingElement: JSXOpeningElement[156,161] selfClosing
            name: JSXIdentifier[157,158] name="d"
        children[3]: JSXExpressionContainer[161,169]
          expression: SequenceExpression[163,167]
            expressions[0]: Identifier[163,164] name="e"
            expressions[1]: Identifier[166,167] name="f"
        closingElement: JSXClosingElement[169,173]
          name: JSXIdentifier[171,172] name="a"
  body[6]: VariableDeclaration[175,263] kind="const"
    declarations: VariableDeclarator[181,262]
      id: Identifier[181,186] name="lines"
      init: JSXElement[192,260]
        openingElement: JSXOpeningElement[192,195]
          name: JSXIdentifier[193,194] name="a"
        children[0]: JSXText[195,226] value="\n\t\tfirst line\n\t\tsecond\tline\n\n\t\t" raw="\n\t\tfirst line\n\t\tsecond\tline\n\n\t\t"
        children[1]: JSXElement[226,231]
          openingElement: JSXOpeningElement[226,231] selfClosing
            name: JSXIdentifier[227,228] name="b"
        children[2]: JSXText[231,238] value=" after " raw=" after "
        children[3]: JSXExpressionContainer[238,243]
          expression: Literal[239,242] value=" " raw="\" \""
        children[4]: JSXText[243,246] value="\n\t\t" raw="\n\t\t"
        children[5]: JSXExpressionContainer[246,249]
          expression: Identifier[247,248] name="c"
        children[6]: JSXText[249,256] value=" last\n\t" raw=" last\n\t"
        closingElement: JSXClosingElement[256,260]
          name: JSXIdentifier[258,259] name="a"
  body[7]: VariableDeclaration[264,290] kind="const"
    declarations: VariableDeclarator[270,289]
      id: Identifier[270,276] name="spaces"
      init: JSXElement[279,289]
        openingElement: JSXOpeningElement[279,282]
          name: JSXIdentifier[280,281] name="a"
        children: JSXText[282,285] value=" b " raw=" b "
        closingElement: JSXClosingElement[285,289]
          name: JSXIdentifier[287,288] name="a"
  body[8]: VariableDeclaration[291,350] kind="const"
    declarations: VariableDeclarator[297,349]
      id: Identifier[297,305] name="entities"
      init: JSXElement[308,349]
        openingElement: JSXOpeningElement[308,311]
          name: JSXIdentifier[309,310] name="a"
        children: JSXText[311,345] value="<b> &c;  d&unknown;" raw="&lt;b&gt; &amp;c; &nbsp;d&unknown;"
        closingElement: JSXClosingElement[345,349]
          name: JSXIdentifier[347,348] name="a"
  body[9]: VariableDeclaration[351,403] kind="const"
    declarations: VariableDeclarator[357,402]
      id: Identifier[357,367] name="spelledOut"
      init: JSXElement[373,400]
        openingElement: JSXOpeningElement[373,376]
          name: JSXIdentifier[374,375] name="a"
        children: JSXText[376,396] value="\n\t\tb \n\t\t\nc\n\t" raw="\n\t\tb&#32;\n\t\t&#10;c\n\t"
        closingElement: JSXClosingElement[396,400]
          name: JSXIdentifier[398,399] name="a"
  body[10]: VariableDeclaration[404,440] kind="const"
    declarations: VariableDeclarator[410,439]
      id: Identifier[410,415] name="given"
      init: JSXElement[418,439]
        openingElement: JSXOpeningElement[418,434]
          name: JSXIdentifier[419,420] name="a"
          attributes: JSXAttribute[421,433]
            name: JSXIdentifier[421,429] name="children"
            value: Literal[430,433] value="b" raw="\"b\""
        children: JSXText[434,435] value="c" raw="c"
        closingElement: JSXClosingElement[435,439]
          name: JSXIdentifier[437,438] name="a"
  body[11]: VariableDeclaration[441,481] kind="const"
    declarations: VariableDeclarator[447,480]
      id: Identifier[447,456] name="fragments"
      init: JSXFragment[459,480]
        openingFragment: JSXOpeningFragment[459,461]
        children[0]: JSXElement[461,466]
          openingElement: JSXOpeningElement[461,466] selfClosing
            name: JSXIdentifier[462,463] name="a"
        children[1]: JSXFragment[466,477]
          openingFragment: JSXOpeningFragment[466,468]
          children[0]: JSXElement[468,473]
            openingElement: JSXOpeningElement[468,473] selfClosing
              name: JSXIdentifier[469,470] name="b"
          children[1]: JSXText[473,474] value="c" raw="c"
          closingFragment: JSXClosingFragment[474,477]
        closingFragment: JSXClosingFragment[477,480]
```

## prints {"mode":"beautify"}: code

```
const none = <a></a>;
const blank = <a></a>;
const empty = (
  <a>
    {}
    {}
  </a>
);
const one = <a>{b}</a>;
const text = <a>b</a>;
const several = (
  <a>
    b{c}
    <d />
    {(e, f)}
  </a>
);
const lines = <a>
		first line
		second	line

		<b /> after {" "}
		{c} last
	</a>;
const spaces = <a> b </a>;
const entities = <a>&lt;b&gt; &amp;c; &nbsp;d&unknown;</a>;
const spelledOut = <a>
		b&#32;
		&#10;c
	</a>;
const given = <a children="b">c</a>;
const fragments = (
  <>
    <a />
    <>
      <b />c
    </>
  </>
);
```

## prints {"mode":"minify"}: code

```
const none=<a></a>;const blank=<a></a>;const empty=<a>{}{}</a>;const one=<a>{b}</a>;const text=<a>b</a>;const several=<a>b{c}<d/>{(e,f)}</a>;const lines=<a>first line second	line<b/> after {" "}{c} last</a>;const spaces=<a> b </a>;const entities=<a>&lt;b&gt; &amp;c; &nbsp;d&unknown;</a>;const spelledOut=<a>
		b&#32;
		&#10;c
	</a>;const given=<a children="b">c</a>;const fragments=<><a/><><b/>c</></>;
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
import {
  jsx as _jsx,
  jsxs as _jsxs,
  Fragment as _Fragment
} from "react/jsx-runtime";
const none = /*#__PURE__*/_jsx("a", {});
const blank = /*#__PURE__*/_jsx("a", {});
const empty = /*#__PURE__*/_jsx("a", {});
const one = /*#__PURE__*/_jsx("a", { children: b });
const text = /*#__PURE__*/_jsx("a", { children: "b" });
const several =
  /*#__PURE__*/_jsxs("a", {
    children: ["b", c, /*#__PURE__*/_jsx("d", {}), (e, f)],
  });
const lines =
  /*#__PURE__*/_jsxs("a", {
    children: [
      "first line second line",
      /*#__PURE__*/_jsx("b", {}),
      " after ",
      " ",
      c,
      " last"
    ],
  });
const spaces = /*#__PURE__*/_jsx("a", { children: " b " });
const entities = /*#__PURE__*/_jsx("a", { children: "<b> &c;  d&unknown;" });
const spelledOut = /*#__PURE__*/_jsx("a", { children: "b  \nc" });
const given = /*#__PURE__*/_jsx("a", { children: "b", children: "c" });
const fragments =
  /*#__PURE__*/_jsxs(_Fragment, {
    children: [
      /*#__PURE__*/_jsx("a", {}),
      /*#__PURE__*/_jsxs(_Fragment, {
        children: [/*#__PURE__*/_jsx("b", {}), "c"],
      })
    ],
  });
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
const none=/*#__PURE__*/React.createElement("a",null);const blank=/*#__PURE__*/React.createElement("a",null);const empty=/*#__PURE__*/React.createElement("a",null);const one=/*#__PURE__*/React.createElement("a",null,b);const text=/*#__PURE__*/React.createElement("a",null,"b");const several=/*#__PURE__*/React.createElement("a",null,"b",c,/*#__PURE__*/React.createElement("d",null),(e,f));const lines=/*#__PURE__*/React.createElement("a",null,"first line second line",/*#__PURE__*/React.createElement("b",null)," after "," ",c," last");const spaces=/*#__PURE__*/React.createElement("a",null," b ");const entities=/*#__PURE__*/React.createElement("a",null,"<b> &c;  d&unknown;");const spelledOut=/*#__PURE__*/React.createElement("a",null,"b  \nc");const given=/*#__PURE__*/React.createElement("a",{children:"b"},"c");const fragments=/*#__PURE__*/React.createElement(React.Fragment,null,/*#__PURE__*/React.createElement("a",null),/*#__PURE__*/React.createElement(React.Fragment,null,/*#__PURE__*/React.createElement("b",null),"c"));
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
import{jsxDEV as _jsxDEV,Fragment as _Fragment}from"react/jsx-dev-runtime";const none=/*#__PURE__*/_jsxDEV("a",{},void 0,false);const blank=/*#__PURE__*/_jsxDEV("a",{},void 0,false);const empty=/*#__PURE__*/_jsxDEV("a",{},void 0,false);const one=/*#__PURE__*/_jsxDEV("a",{children:b},void 0,false);const text=/*#__PURE__*/_jsxDEV("a",{children:"b"},void 0,false);const several=/*#__PURE__*/_jsxDEV("a",{children:["b",c,/*#__PURE__*/_jsxDEV("d",{},void 0,false),(e,f)]},void 0,true);const lines=/*#__PURE__*/_jsxDEV("a",{children:["first line second line",/*#__PURE__*/_jsxDEV("b",{},void 0,false)," after "," ",c," last"]},void 0,true);const spaces=/*#__PURE__*/_jsxDEV("a",{children:" b "},void 0,false);const entities=/*#__PURE__*/_jsxDEV("a",{children:"<b> &c;  d&unknown;"},void 0,false);const spelledOut=/*#__PURE__*/_jsxDEV("a",{children:"b  \nc"},void 0,false);const given=/*#__PURE__*/_jsxDEV("a",{children:"b",children:"c"},void 0,false);const fragments=/*#__PURE__*/_jsxDEV(_Fragment,{children:[/*#__PURE__*/_jsxDEV("a",{},void 0,false),/*#__PURE__*/_jsxDEV(_Fragment,{children:[/*#__PURE__*/_jsxDEV("b",{},void 0,false),"c"]},void 0,true)]},void 0,true);
```
