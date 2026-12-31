## parses: tree

```
Program[0,885] sourceType="module"
  body[0]: VariableDeclaration[0,48] kind="const"
    declarations: VariableDeclarator[6,47]
      id: Identifier[6,10] name="runs"
      init: JSXElement[13,47]
        openingElement: JSXOpeningElement[13,16]
          name: JSXIdentifier[14,15] name="p"
        children[0]: JSXText[16,29] value="  two  spaces" raw="  two  spaces"
        children[1]: JSXExpressionContainer[29,32]
          expression: Identifier[30,31] name="a"
        children[2]: JSXText[32,43] value="   three   " raw="   three   "
        closingElement: JSXClosingElement[43,47]
          name: JSXIdentifier[45,46] name="p"
  body[1]: VariableDeclaration[49,94] kind="const"
    declarations: VariableDeclarator[55,93]
      id: Identifier[55,61] name="spaces"
      init: JSXElement[64,93]
        openingElement: JSXOpeningElement[64,67]
          name: JSXIdentifier[65,66] name="p"
        children[0]: JSXText[67,68] value=" " raw=" "
        children[1]: JSXExpressionContainer[68,71]
          expression: Identifier[69,70] name="a"
        children[2]: JSXText[71,72] value=" " raw=" "
        children[3]: JSXExpressionContainer[72,75]
          expression: Identifier[73,74] name="b"
        children[4]: JSXExpressionContainer[75,80]
          expression: Literal[76,79] value=" " raw="\" \""
        children[5]: JSXExpressionContainer[80,85]
          expression: Literal[81,84] value=" " raw="\" \""
        children[6]: JSXExpressionContainer[85,88]
          expression: Identifier[86,87] name="c"
        children[7]: JSXText[88,89] value=" " raw=" "
        closingElement: JSXClosingElement[89,93]
          name: JSXIdentifier[91,92] name="p"
  body[2]: VariableDeclaration[95,187] kind="const"
    declarations: VariableDeclarator[101,186]
      id: Identifier[101,108] name="spelled"
      init: JSXElement[114,184]
        openingElement: JSXOpeningElement[114,117]
          name: JSXIdentifier[115,116] name="p"
        children[0]: JSXText[117,120] value="\n\t\t" raw="\n\t\t"
        children[1]: JSXExpressionContainer[120,125]
          expression: Literal[121,124] value=" " raw="\" \""
        children[2]: JSXText[125,131] value="\n\t\tone" raw="\n\t\tone"
        children[3]: JSXExpressionContainer[131,136]
          expression: Literal[132,135] value=" " raw="\" \""
        children[4]: JSXText[136,139] value="\n\t\t" raw="\n\t\t"
        children[5]: JSXElement[139,149]
          openingElement: JSXOpeningElement[139,142]
            name: JSXIdentifier[140,141] name="b"
          children: JSXText[142,145] value="two" raw="two"
          closingElement: JSXClosingElement[145,149]
            name: JSXIdentifier[147,148] name="b"
        children[6]: JSXExpressionContainer[149,154]
          expression: Literal[150,153] value=" " raw="\" \""
        children[7]: JSXText[154,157] value="\n\t\t" raw="\n\t\t"
        children[8]: JSXExpressionContainer[157,162]
          expression: Literal[158,161] value=" " raw="' '"
        children[9]: JSXText[162,173] value="\n\t\tthree\n\t\t" raw="\n\t\tthree\n\t\t"
        children[10]: JSXExpressionContainer[173,178]
          expression: Literal[174,177] value=" " raw="\" \""
        children[11]: JSXText[178,180] value="\n\t" raw="\n\t"
        closingElement: JSXClosingElement[180,184]
          name: JSXIdentifier[182,183] name="p"
  body[3]: VariableDeclaration[188,248] kind="const"
    declarations: VariableDeclarator[194,247]
      id: Identifier[194,199] name="empty"
      init: ArrayExpression[202,247]
        elements[0]: JSXElement[203,211]
          openingElement: JSXOpeningElement[203,206]
            name: JSXIdentifier[204,205] name="p"
          children: JSXText[206,207] value=" " raw=" "
          closingElement: JSXClosingElement[207,211]
            name: JSXIdentifier[209,210] name="p"
        elements[1]: JSXElement[213,222]
          openingElement: JSXOpeningElement[213,216]
            name: JSXIdentifier[214,215] name="p"
          children: JSXText[216,218] value="  " raw="  "
          closingElement: JSXClosingElement[218,222]
            name: JSXIdentifier[220,221] name="p"
        elements[2]: JSXElement[224,236]
          openingElement: JSXOpeningElement[224,227]
            name: JSXIdentifier[225,226] name="p"
          children: JSXExpressionContainer[227,232]
            expression: Literal[228,231] value=" " raw="\" \""
          closingElement: JSXClosingElement[232,236]
            name: JSXIdentifier[234,235] name="p"
        elements[3]: JSXElement[238,246]
          openingElement: JSXOpeningElement[238,241]
            name: JSXIdentifier[239,240] name="p"
          children: JSXText[241,242] value="\n" raw="\n"
          closingElement: JSXClosingElement[242,246]
            name: JSXIdentifier[244,245] name="p"
  body[4]: VariableDeclaration[249,313] kind="const"
    declarations: VariableDeclarator[255,312]
      id: Identifier[255,263] name="entities"
      init: JSXElement[269,310]
        openingElement: JSXOpeningElement[269,272]
          name: JSXIdentifier[270,271] name="p"
        children: JSXText[272,306] value="\n\t\t spelled out \n\t\ttext\n\t" raw="\n\t\t&#32;spelled out&#x20;\n\t\ttext\n\t"
        closingElement: JSXClosingElement[306,310]
          name: JSXIdentifier[308,309] name="p"
  body[5]: VariableDeclaration[314,354] kind="const"
    declarations: VariableDeclarator[320,353]
      id: Identifier[320,326] name="beside"
      init: JSXElement[329,353]
        openingElement: JSXOpeningElement[329,332]
          name: JSXIdentifier[330,331] name="p"
        children: JSXText[332,349] value="\n\tone   two \n" raw="\n\tone &#32; two \n"
        closingElement: JSXClosingElement[349,353]
          name: JSXIdentifier[351,352] name="p"
  body[6]: VariableDeclaration[355,429] kind="const"
    declarations: VariableDeclarator[361,428]
      id: Identifier[361,371] name="blankLines"
      init: JSXElement[377,426]
        openingElement: JSXOpeningElement[377,381]
          name: JSXIdentifier[378,380] name="ul"
        children[0]: JSXText[381,385] value="\n\n\t\t" raw="\n\n\t\t"
        children[1]: JSXElement[385,391]
          openingElement: JSXOpeningElement[385,391] selfClosing
            name: JSXIdentifier[386,388] name="li"
        children[2]: JSXText[391,396] value="\n\n\n\t\t" raw="\n\n\n\t\t"
        children[3]: JSXElement[396,402]
          openingElement: JSXOpeningElement[396,402] selfClosing
            name: JSXIdentifier[397,399] name="li"
        children[4]: JSXText[402,421] value="\n\t\ttext\n\n\n\t\ttext\n\n\t" raw="\n\t\ttext\n\n\n\t\ttext\n\n\t"
        closingElement: JSXClosingElement[421,426]
          name: JSXIdentifier[423,425] name="ul"
  body[7]: VariableDeclaration[430,482] kind="const"
    declarations: VariableDeclarator[436,481]
      id: Identifier[436,442] name="nested"
      init: JSXElement[445,481]
        openingElement: JSXOpeningElement[445,448]
          name: JSXIdentifier[446,447] name="p"
        children[0]: JSXElement[448,469]
          openingElement: JSXOpeningElement[448,451]
            name: JSXIdentifier[449,450] name="b"
          children[0]: JSXText[451,454] value="\n\n\t" raw="\n\n\t"
          children[1]: JSXExpressionContainer[454,459]
            expression: Literal[455,458] value=" " raw="\" \""
          children[2]: JSXText[459,465] value=" =" raw="&#32;="
          closingElement: JSXClosingElement[465,469]
            name: JSXIdentifier[467,468] name="b"
        children[1]: JSXExpressionContainer[469,474]
          expression: Literal[470,473] value=" " raw="\" \""
        children[2]: JSXExpressionContainer[474,477]
          expression: Identifier[475,476] name="a"
        closingElement: JSXClosingElement[477,481]
          name: JSXIdentifier[479,480] name="p"
  body[8]: VariableDeclaration[483,604] kind="const"
    declarations: VariableDeclarator[489,603]
      id: Identifier[489,500] name="punctuation"
      init: JSXElement[503,603]
        openingElement: JSXOpeningElement[503,506]
          name: JSXIdentifier[504,505] name="p"
        children[0]: JSXText[506,508] value="\n\t" raw="\n\t"
        children[1]: JSXElement[508,518]
          openingElement: JSXOpeningElement[508,511]
            name: JSXIdentifier[509,510] name="b"
          children: JSXText[511,514] value="one" raw="one"
          closingElement: JSXClosingElement[514,518]
            name: JSXIdentifier[516,517] name="b"
        children[2]: JSXText[518,520] value=", " raw=", "
        children[3]: JSXElement[520,530]
          openingElement: JSXOpeningElement[520,523]
            name: JSXIdentifier[521,522] name="i"
          children: JSXText[523,526] value="two" raw="two"
          closingElement: JSXClosingElement[526,530]
            name: JSXIdentifier[528,529] name="i"
        children[4]: JSXText[530,534] value="\n\t. " raw="\n\t. "
        children[5]: JSXElement[534,540]
          openingElement: JSXOpeningElement[534,540] selfClosing
            name: JSXIdentifier[535,537] name="br"
        children[6]: JSXText[540,544] value="\n\t! " raw="\n\t! "
        children[7]: JSXElement[544,550]
          openingElement: JSXOpeningElement[544,550] selfClosing
            name: JSXIdentifier[545,547] name="br"
        children[8]: JSXText[550,555] value="long " raw="long "
        children[9]: JSXElement[555,561]
          openingElement: JSXOpeningElement[555,561] selfClosing
            name: JSXIdentifier[556,558] name="br"
        children[10]: JSXElement[561,573]
          openingElement: JSXOpeningElement[561,564]
            name: JSXIdentifier[562,563] name="i"
          children: JSXText[564,569] value="three" raw="three"
          closingElement: JSXClosingElement[569,573]
            name: JSXIdentifier[571,572] name="i"
        children[11]: JSXText[573,576] value="(\n\t" raw="(\n\t"
        children[12]: JSXExpressionContainer[576,579]
          expression: Identifier[577,578] name="a"
        children[13]: JSXText[579,582] value="\n\t)" raw="\n\t)"
        children[14]: JSXElement[582,588]
          openingElement: JSXOpeningElement[582,588] selfClosing
            name: JSXIdentifier[583,585] name="br"
        children[15]: JSXText[588,592] value="long" raw="long"
        children[16]: JSXElement[592,598]
          openingElement: JSXOpeningElement[592,598] selfClosing
            name: JSXIdentifier[593,595] name="br"
        children[17]: JSXText[598,599] value="!" raw="!"
        closingElement: JSXClosingElement[599,603]
          name: JSXIdentifier[601,602] name="p"
  body[9]: VariableDeclaration[605,653] kind="const"
    declarations: VariableDeclarator[611,652]
      id: Identifier[611,617] name="inside"
      init: JSXElement[620,652]
        openingElement: JSXOpeningElement[620,623]
          name: JSXIdentifier[621,622] name="p"
        children: JSXText[623,648] value="two  spaces inside a line" raw="two  spaces inside a line"
        closingElement: JSXClosingElement[648,652]
          name: JSXIdentifier[650,651] name="p"
  body[10]: VariableDeclaration[654,697] kind="const"
    declarations: VariableDeclarator[660,696]
      id: Identifier[660,665] name="after"
      init: JSXElement[668,696]
        openingElement: JSXOpeningElement[668,671]
          name: JSXIdentifier[669,670] name="p"
        children[0]: JSXExpressionContainer[671,674]
          expression: Identifier[672,673] name="a"
        children[1]: JSXText[674,692] value="  two spaces after" raw="  two spaces after"
        closingElement: JSXClosingElement[692,696]
          name: JSXIdentifier[694,695] name="p"
  body[11]: VariableDeclaration[698,757] kind="const"
    declarations: VariableDeclarator[704,756]
      id: Identifier[704,710] name="parted"
      init: JSXElement[716,754]
        openingElement: JSXOpeningElement[716,720]
          name: JSXIdentifier[717,719] name="ul"
        children[0]: JSXText[720,723] value="\n\t\t" raw="\n\t\t"
        children[1]: JSXElement[723,729]
          openingElement: JSXOpeningElement[723,729] selfClosing
            name: JSXIdentifier[724,726] name="li"
        children[2]: JSXText[729,733] value="\n\n\t\t" raw="\n\n\t\t"
        children[3]: JSXElement[733,739]
          openingElement: JSXOpeningElement[733,739] selfClosing
            name: JSXIdentifier[734,736] name="li"
        children[4]: JSXText[739,744] value="\n\n\n\t\t" raw="\n\n\n\t\t"
        children[5]: JSXExpressionContainer[744,747]
          expression: Identifier[745,746] name="a"
        children[6]: JSXText[747,749] value="\n\t" raw="\n\t"
        closingElement: JSXClosingElement[749,754]
          name: JSXIdentifier[751,753] name="ul"
  body[12]: VariableDeclaration[758,804] kind="const"
    declarations: VariableDeclarator[764,803]
      id: Identifier[764,771] name="leading"
      init: JSXElement[774,803]
        openingElement: JSXOpeningElement[774,777]
          name: JSXIdentifier[775,776] name="p"
        children[0]: JSXExpressionContainer[777,782]
          expression: Literal[778,781] value=" " raw="\" \""
        children[1]: JSXText[782,784] value="\n\t" raw="\n\t"
        children[2]: JSXElement[784,794]
          openingElement: JSXOpeningElement[784,787]
            name: JSXIdentifier[785,786] name="b"
          children: JSXText[787,790] value="one" raw="one"
          closingElement: JSXClosingElement[790,794]
            name: JSXIdentifier[792,793] name="b"
        children[3]: JSXText[794,799] value=" text" raw=" text"
        closingElement: JSXClosingElement[799,803]
          name: JSXIdentifier[801,802] name="p"
  body[13]: VariableDeclaration[805,851] kind="const"
    declarations: VariableDeclarator[811,850]
      id: Identifier[811,819] name="trailing"
      init: JSXElement[822,850]
        openingElement: JSXOpeningElement[822,825]
          name: JSXIdentifier[823,824] name="p"
        children[0]: JSXElement[825,835]
          openingElement: JSXOpeningElement[825,828]
            name: JSXIdentifier[826,827] name="b"
          children: JSXText[828,831] value="one" raw="one"
          closingElement: JSXClosingElement[831,835]
            name: JSXIdentifier[833,834] name="b"
        children[1]: JSXText[835,840] value=" text" raw=" text"
        children[2]: JSXExpressionContainer[840,845]
          expression: Literal[841,844] value=" " raw="\" \""
        children[3]: JSXText[845,846] value="\n" raw="\n"
        closingElement: JSXClosingElement[846,850]
          name: JSXIdentifier[848,849] name="p"
  body[14]: VariableDeclaration[852,884] kind="const"
    declarations: VariableDeclarator[858,883]
      id: Identifier[858,866] name="oneSpace"
      init: JSXElement[869,883]
        openingElement: JSXOpeningElement[869,872]
          name: JSXIdentifier[870,871] name="p"
        children[0]: JSXText[872,873] value=" " raw=" "
        children[1]: JSXElement[873,878]
          openingElement: JSXOpeningElement[873,878] selfClosing
            name: JSXIdentifier[874,875] name="b"
        children[2]: JSXText[878,879] value=" " raw=" "
        closingElement: JSXClosingElement[879,883]
          name: JSXIdentifier[881,882] name="p"
```

## prints {"mode":"beautify"}: code

```
const runs = <p>  two  spaces{a}   three   </p>;
const spaces = <p> {a} {b}{" "}{" "}{c} </p>;
const spelled = <p>
		{" "}
		one{" "}
		<b>two</b>{" "}
		{" "}
		three
		{" "}
	</p>;
const empty = [<p> </p>, <p>  </p>, <p> </p>, <p></p>];
const entities = <p>
		&#32;spelled out&#x20;
		text
	</p>;
const beside = <p>
	one &#32; two 
</p>;
const blankLines = (
  <ul>
    <li />
    <li />
    text text
  </ul>
);
const nested = (
  <p>
    <b>

	{" "}&#32;=</b> {a}
  </p>
);
const punctuation = (
  <p>
    <b>one</b>, <i>two</i>. <br />! <br />
    long <br />
    <i>three</i>({a}
    )<br />
    long
    <br />!
  </p>
);
const inside = <p>two  spaces inside a line</p>;
const after = <p>{a}  two spaces after</p>;
const parted = (
  <ul>
    <li />

    <li />

    {a}
  </ul>
);
const leading = (
  <p>
    {" "}
    <b>one</b> text
  </p>
);
const trailing = (
  <p>
    <b>one</b> text{" "}
  </p>
);
const oneSpace = (
  <p>
    {" "}
    <b />{" "}
  </p>
);
```

## prints {"mode":"minify"}: code

```
const runs=<p>  two  spaces{a}   three   </p>;const spaces=<p> {a} {b}{" "}{" "}{c} </p>;const spelled=<p>{" "}one{" "}<b>two</b>{" "}{" "}three{" "}</p>;const empty=[<p> </p>,<p>  </p>,<p>{" "}</p>,<p></p>];const entities=<p>
		&#32;spelled out&#x20;
		text
	</p>;const beside=<p>
	one &#32; two 
</p>;const blankLines=<ul><li/><li/>text text</ul>;const nested=<p><b>{" "}&#32;=</b>{" "}{a}</p>;const punctuation=<p><b>one</b>, <i>two</i>. <br/>! <br/>long <br/><i>three</i>({a})<br/>long<br/>!</p>;const inside=<p>two  spaces inside a line</p>;const after=<p>{a}  two spaces after</p>;const parted=<ul><li/><li/>{a}</ul>;const leading=<p>{" "}<b>one</b> text</p>;const trailing=<p><b>one</b> text{" "}</p>;const oneSpace=<p> <b/> </p>;
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
import { jsxs as _jsxs, jsx as _jsx } from "react/jsx-runtime";
const runs =
  /*#__PURE__*/_jsxs("p", { children: ["  two  spaces", a, "   three   "] });
const spaces =
  /*#__PURE__*/_jsxs("p", { children: [" ", a, " ", b, " ", " ", c, " "] });
const spelled =
  /*#__PURE__*/_jsxs("p", {
    children: [
      " ",
      "one",
      " ",
      /*#__PURE__*/_jsx("b", { children: "two" }),
      " ",
      " ",
      "three",
      " "
    ],
  });
const empty = [
  /*#__PURE__*/_jsx("p", { children: " " }),
  /*#__PURE__*/_jsx("p", { children: "  " }),
  /*#__PURE__*/_jsx("p", { children: " " }),
  /*#__PURE__*/_jsx("p", {})
];
const entities = /*#__PURE__*/_jsx("p", { children: " spelled out  text" });
const beside = /*#__PURE__*/_jsx("p", { children: "one   two " });
const blankLines =
  /*#__PURE__*/_jsxs("ul", {
    children: [
      /*#__PURE__*/_jsx("li", {}),
      /*#__PURE__*/_jsx("li", {}),
      "text text"
    ],
  });
const nested =
  /*#__PURE__*/_jsxs("p", {
    children: [
      /*#__PURE__*/_jsxs("b", {
        children: [" ", " ="],
      }),
      " ",
      a
    ],
  });
const punctuation =
  /*#__PURE__*/_jsxs("p", {
    children: [
      /*#__PURE__*/_jsx("b", { children: "one" }),
      ", ",
      /*#__PURE__*/_jsx("i", { children: "two" }),
      ". ",
      /*#__PURE__*/_jsx("br", {}),
      "! ",
      /*#__PURE__*/_jsx("br", {}),
      "long ",
      /*#__PURE__*/_jsx("br", {}),
      /*#__PURE__*/_jsx("i", { children: "three" }),
      "(",
      a,
      ")",
      /*#__PURE__*/_jsx("br", {}),
      "long",
      /*#__PURE__*/_jsx("br", {}),
      "!"
    ],
  });
const inside =
  /*#__PURE__*/_jsx("p", { children: "two  spaces inside a line" });
const after = /*#__PURE__*/_jsxs("p", { children: [a, "  two spaces after"] });
const parted =
  /*#__PURE__*/_jsxs("ul", {
    children: [/*#__PURE__*/_jsx("li", {}), /*#__PURE__*/_jsx("li", {}), a],
  });
const leading =
  /*#__PURE__*/_jsxs("p", {
    children: [" ", /*#__PURE__*/_jsx("b", { children: "one" }), " text"],
  });
const trailing =
  /*#__PURE__*/_jsxs("p", {
    children: [/*#__PURE__*/_jsx("b", { children: "one" }), " text", " "],
  });
const oneSpace =
  /*#__PURE__*/_jsxs("p", { children: [" ", /*#__PURE__*/_jsx("b", {}), " "] });
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
const runs=/*#__PURE__*/React.createElement("p",null,"  two  spaces",a,"   three   ");const spaces=/*#__PURE__*/React.createElement("p",null," ",a," ",b," "," ",c," ");const spelled=/*#__PURE__*/React.createElement("p",null," ","one"," ",/*#__PURE__*/React.createElement("b",null,"two")," "," ","three"," ");const empty=[/*#__PURE__*/React.createElement("p",null," "),/*#__PURE__*/React.createElement("p",null,"  "),/*#__PURE__*/React.createElement("p",null," "),/*#__PURE__*/React.createElement("p",null)];const entities=/*#__PURE__*/React.createElement("p",null," spelled out  text");const beside=/*#__PURE__*/React.createElement("p",null,"one   two ");const blankLines=/*#__PURE__*/React.createElement("ul",null,/*#__PURE__*/React.createElement("li",null),/*#__PURE__*/React.createElement("li",null),"text text");const nested=/*#__PURE__*/React.createElement("p",null,/*#__PURE__*/React.createElement("b",null," "," =")," ",a);const punctuation=/*#__PURE__*/React.createElement("p",null,/*#__PURE__*/React.createElement("b",null,"one"),", ",/*#__PURE__*/React.createElement("i",null,"two"),". ",/*#__PURE__*/React.createElement("br",null),"! ",/*#__PURE__*/React.createElement("br",null),"long ",/*#__PURE__*/React.createElement("br",null),/*#__PURE__*/React.createElement("i",null,"three"),"(",a,")",/*#__PURE__*/React.createElement("br",null),"long",/*#__PURE__*/React.createElement("br",null),"!");const inside=/*#__PURE__*/React.createElement("p",null,"two  spaces inside a line");const after=/*#__PURE__*/React.createElement("p",null,a,"  two spaces after");const parted=/*#__PURE__*/React.createElement("ul",null,/*#__PURE__*/React.createElement("li",null),/*#__PURE__*/React.createElement("li",null),a);const leading=/*#__PURE__*/React.createElement("p",null," ",/*#__PURE__*/React.createElement("b",null,"one")," text");const trailing=/*#__PURE__*/React.createElement("p",null,/*#__PURE__*/React.createElement("b",null,"one")," text"," ");const oneSpace=/*#__PURE__*/React.createElement("p",null," ",/*#__PURE__*/React.createElement("b",null)," ");
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
import{jsxDEV as _jsxDEV}from"react/jsx-dev-runtime";const runs=/*#__PURE__*/_jsxDEV("p",{children:["  two  spaces",a,"   three   "]},void 0,true);const spaces=/*#__PURE__*/_jsxDEV("p",{children:[" ",a," ",b," "," ",c," "]},void 0,true);const spelled=/*#__PURE__*/_jsxDEV("p",{children:[" ","one"," ",/*#__PURE__*/_jsxDEV("b",{children:"two"},void 0,false)," "," ","three"," "]},void 0,true);const empty=[/*#__PURE__*/_jsxDEV("p",{children:" "},void 0,false),/*#__PURE__*/_jsxDEV("p",{children:"  "},void 0,false),/*#__PURE__*/_jsxDEV("p",{children:" "},void 0,false),/*#__PURE__*/_jsxDEV("p",{},void 0,false)];const entities=/*#__PURE__*/_jsxDEV("p",{children:" spelled out  text"},void 0,false);const beside=/*#__PURE__*/_jsxDEV("p",{children:"one   two "},void 0,false);const blankLines=/*#__PURE__*/_jsxDEV("ul",{children:[/*#__PURE__*/_jsxDEV("li",{},void 0,false),/*#__PURE__*/_jsxDEV("li",{},void 0,false),"text text"]},void 0,true);const nested=/*#__PURE__*/_jsxDEV("p",{children:[/*#__PURE__*/_jsxDEV("b",{children:[" "," ="]},void 0,true)," ",a]},void 0,true);const punctuation=/*#__PURE__*/_jsxDEV("p",{children:[/*#__PURE__*/_jsxDEV("b",{children:"one"},void 0,false),", ",/*#__PURE__*/_jsxDEV("i",{children:"two"},void 0,false),". ",/*#__PURE__*/_jsxDEV("br",{},void 0,false),"! ",/*#__PURE__*/_jsxDEV("br",{},void 0,false),"long ",/*#__PURE__*/_jsxDEV("br",{},void 0,false),/*#__PURE__*/_jsxDEV("i",{children:"three"},void 0,false),"(",a,")",/*#__PURE__*/_jsxDEV("br",{},void 0,false),"long",/*#__PURE__*/_jsxDEV("br",{},void 0,false),"!"]},void 0,true);const inside=/*#__PURE__*/_jsxDEV("p",{children:"two  spaces inside a line"},void 0,false);const after=/*#__PURE__*/_jsxDEV("p",{children:[a,"  two spaces after"]},void 0,true);const parted=/*#__PURE__*/_jsxDEV("ul",{children:[/*#__PURE__*/_jsxDEV("li",{},void 0,false),/*#__PURE__*/_jsxDEV("li",{},void 0,false),a]},void 0,true);const leading=/*#__PURE__*/_jsxDEV("p",{children:[" ",/*#__PURE__*/_jsxDEV("b",{children:"one"},void 0,false)," text"]},void 0,true);const trailing=/*#__PURE__*/_jsxDEV("p",{children:[/*#__PURE__*/_jsxDEV("b",{children:"one"},void 0,false)," text"," "]},void 0,true);const oneSpace=/*#__PURE__*/_jsxDEV("p",{children:[" ",/*#__PURE__*/_jsxDEV("b",{},void 0,false)," "]},void 0,true);
```
