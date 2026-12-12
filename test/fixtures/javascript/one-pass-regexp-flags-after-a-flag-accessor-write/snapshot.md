## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] [[13,14] regexp[14,19|15,16|17,19]=/x/gi .[19,20] name[20,25] ,[25,26] string[27,29|28,28]="" +/-[30,31] regexp[32,38|33,34|35,38]=/x/gim ,[38,39] regexp[40,44|41,42|43,44]=/x/g .[44,45] name[45,51] ][51,52] .[52,53] name[53,57] ([57,58] string[58,61|59,60]=" " )[61,62] ;[62,63] delete[64,70] name[71,77] .[77,78] name[78,87] .[87,88] name[88,94] ;[94,95] delete[96,102] name[103,109] .[109,110] name[110,119] [[119,120] string[120,129|121,128]="unicode" ][129,130] ;[130,131] function[132,140] name[141,155] ([155,156] )[156,157] {[158,159] delete[161,167] name[168,174] .[174,175] name[175,184] .[184,185] name[185,195] ;[195,196] }[197,198] name[199,213] ([213,214] )[214,215] ;[215,216] name[217,224] .[224,225] name[225,228] ([228,229] name[229,235] )[235,236] ;[236,237] name[238,245] .[245,246] name[246,249] ([249,250] name[250,254] .[254,255] name[255,264] ([264,265] regexp[265,269|266,267|268,269]=/x/g .[269,270] name[270,275] )[275,276] ,[276,277] regexp[278,283|279,280|281,283]=/x/gu .[283,284] name[284,289] ,[289,290] regexp[291,297|292,293|294,297]=/x/gim .[297,298] name[298,303] )[303,304] ;[304,305] name[306,313] .[313,314] name[314,317] ([317,318] name[318,324] ([324,325] regexp[325,329|326,327|328,329]=/x/g )[329,330] ,[330,331] string[332,334|333,333]="" +/-[335,336] regexp[337,342|338,339|340,342]=/x/gi ,[342,343] regexp[344,349|345,346|347,349]=/x/gm +/-[350,351] string[352,354|353,353]="" ,[354,355] regexp[356,361|357,358|359,361]=/x/gu .[361,362] name[362,370] ([370,371] )[371,372] )[372,373] ;[373,374] name[375,382] .[382,383] name[383,386] ([386,387] regexp[387,391|388,389|390,391]=/x/g .[391,392] name[392,398] ,[398,399] regexp[400,404|401,402|403,404]=/x/i .[404,405] name[405,415] ,[415,416] regexp[417,421|418,419|420,421]=/x/m .[421,422] name[422,431] ,[431,432] regexp[433,436|434,435]=/x/ .[436,437] name[437,443] )[443,444] ;[444,445] end=446
```

## parses: tree

```
Program[0,446] sourceType="module"
  body[0]: VariableDeclaration[0,63] kind="var"
    declarations: VariableDeclarator[4,62]
      id: Identifier[4,10] name="before"
      init: CallExpression[13,62]
        callee: MemberExpression[13,57]
          object: ArrayExpression[13,52]
            elements[0]: MemberExpression[14,25]
              object: Literal[14,19] raw="/x/gi"
              property: Identifier[20,25] name="flags"
            elements[1]: BinaryExpression[27,38] operator="+"
              left: Literal[27,29] raw="\"\""
              right: Literal[32,38] raw="/x/gim"
            elements[2]: MemberExpression[40,51]
              object: Literal[40,44] raw="/x/g"
              property: Identifier[45,51] name="global"
          property: Identifier[53,57] name="join"
        arguments: Literal[58,61] value=" " raw="\" \""
  body[1]: ExpressionStatement[64,95]
    expression: UnaryExpression[64,94] prefix operator="delete"
      argument: MemberExpression[71,94]
        object: MemberExpression[71,87]
          object: Identifier[71,77] name="RegExp"
          property: Identifier[78,87] name="prototype"
        property: Identifier[88,94] name="global"
  body[2]: ExpressionStatement[96,131]
    expression: UnaryExpression[96,130] prefix operator="delete"
      argument: MemberExpression[103,130] computed
        object: MemberExpression[103,119]
          object: Identifier[103,109] name="RegExp"
          property: Identifier[110,119] name="prototype"
        property: Literal[120,129] value="unicode" raw="\"unicode\""
  body[3]: FunctionDeclaration[132,198]
    id: Identifier[141,155] name="dropIgnoreCase"
    body: BlockStatement[158,198]
      body: ExpressionStatement[161,196]
        expression: UnaryExpression[161,195] prefix operator="delete"
          argument: MemberExpression[168,195]
            object: MemberExpression[168,184]
              object: Identifier[168,174] name="RegExp"
              property: Identifier[175,184] name="prototype"
            property: Identifier[185,195] name="ignoreCase"
  body[4]: ExpressionStatement[199,216]
    expression: CallExpression[199,215]
      callee: Identifier[199,213] name="dropIgnoreCase"
  body[5]: ExpressionStatement[217,237]
    expression: CallExpression[217,236]
      callee: MemberExpression[217,228]
        object: Identifier[217,224] name="console"
        property: Identifier[225,228] name="log"
      arguments: Identifier[229,235] name="before"
  body[6]: ExpressionStatement[238,305]
    expression: CallExpression[238,304]
      callee: MemberExpression[238,249]
        object: Identifier[238,245] name="console"
        property: Identifier[246,249] name="log"
      arguments[0]: CallExpression[250,276]
        callee: MemberExpression[250,264]
          object: Identifier[250,254] name="JSON"
          property: Identifier[255,264] name="stringify"
        arguments: MemberExpression[265,275]
          object: Literal[265,269] raw="/x/g"
          property: Identifier[270,275] name="flags"
      arguments[1]: MemberExpression[278,289]
        object: Literal[278,283] raw="/x/gu"
        property: Identifier[284,289] name="flags"
      arguments[2]: MemberExpression[291,303]
        object: Literal[291,297] raw="/x/gim"
        property: Identifier[298,303] name="flags"
  body[7]: ExpressionStatement[306,374]
    expression: CallExpression[306,373]
      callee: MemberExpression[306,317]
        object: Identifier[306,313] name="console"
        property: Identifier[314,317] name="log"
      arguments[0]: CallExpression[318,330]
        callee: Identifier[318,324] name="String"
        arguments: Literal[325,329] raw="/x/g"
      arguments[1]: BinaryExpression[332,342] operator="+"
        left: Literal[332,334] raw="\"\""
        right: Literal[337,342] raw="/x/gi"
      arguments[2]: BinaryExpression[344,354] operator="+"
        left: Literal[344,349] raw="/x/gm"
        right: Literal[352,354] raw="\"\""
      arguments[3]: CallExpression[356,372]
        callee: MemberExpression[356,370]
          object: Literal[356,361] raw="/x/gu"
          property: Identifier[362,370] name="toString"
  body[8]: ExpressionStatement[375,445]
    expression: CallExpression[375,444]
      callee: MemberExpression[375,386]
        object: Identifier[375,382] name="console"
        property: Identifier[383,386] name="log"
      arguments[0]: MemberExpression[387,398]
        object: Literal[387,391] raw="/x/g"
        property: Identifier[392,398] name="global"
      arguments[1]: MemberExpression[400,415]
        object: Literal[400,404] raw="/x/i"
        property: Identifier[405,415] name="ignoreCase"
      arguments[2]: MemberExpression[417,431]
        object: Literal[417,421] raw="/x/m"
        property: Identifier[422,431] name="multiline"
      arguments[3]: MemberExpression[433,443]
        object: Literal[433,436] raw="/x/"
        property: Identifier[437,443] name="source"
```

## prints {"mode":"beautify"}: code

```
var before = [/x/gi.flags, "" + /x/gim, /x/g.global].join(" ");
delete RegExp.prototype.global;
delete RegExp.prototype["unicode"];
function dropIgnoreCase() {
  delete RegExp.prototype.ignoreCase;
}
dropIgnoreCase();
console.log(before);
console.log(JSON.stringify(/x/g.flags), /x/gu.flags, /x/gim.flags);
console.log(String(/x/g), "" + /x/gi, /x/gm + "", /x/gu.toString());
console.log(/x/g.global, /x/i.ignoreCase, /x/m.multiline, /x/.source);
```

## prints {"mode":"minify"}: code

```
var before=[/x/gi.flags,""+/x/gim,/x/g.global].join(" ");delete RegExp.prototype.global;delete RegExp.prototype["unicode"];function dropIgnoreCase(){delete RegExp.prototype.ignoreCase}dropIgnoreCase();console.log(before);console.log(JSON.stringify(/x/g.flags),/x/gu.flags,/x/gim.flags);console.log(String(/x/g),""+/x/gi,/x/gm+"",/x/gu.toString());console.log(/x/g.global,/x/i.ignoreCase,/x/m.multiline,/x/.source);
```

## prints {"mode":"minify","compress":{"unsafe":true},"mangle":false}: code

```
var before=[/x/gi.flags,""+/x/gim,/x/g.global].join(" ");delete RegExp.prototype.global,delete RegExp.prototype.unicode;function dropIgnoreCase(){delete RegExp.prototype.ignoreCase}dropIgnoreCase(),console.log(before),console.log(JSON.stringify(/x/g.flags),/x/gu.flags,/x/gim.flags),console.log((/x/g)+"",""+/x/gi,/x/gm+"",/x/gu.toString()),console.log(/x/g.global,/x/i.ignoreCase,!0,"x");
```

## prints {"mode":"minify","compress":{"unsafe":true,"toplevel":true},"mangle":{"toplevel":true}}: code

```
var e=[/x/gi.flags,""+/x/gim,/x/g.global].join(" ");delete RegExp.prototype.global,delete RegExp.prototype.unicode,delete RegExp.prototype.ignoreCase,console.log(e),console.log(JSON.stringify(/x/g.flags),/x/gu.flags,/x/gim.flags),console.log((/x/g)+"",""+/x/gi,/x/gm+"",/x/gu.toString()),console.log(/x/g.global,/x/i.ignoreCase,!0,"x");
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var before=[/x/gi.flags,""+/x/gim,/x/g.global].join(" ");delete RegExp.prototype.global,delete RegExp.prototype.unicode;function dropIgnoreCase(){delete RegExp.prototype.ignoreCase}dropIgnoreCase(),console.log(before),console.log(JSON.stringify(/x/g.flags),/x/gu.flags,/x/gim.flags),console.log(String(/x/g),""+/x/gi,/x/gm+"",/x/gu.toString()),console.log(/x/g.global,/x/i.ignoreCase,!0,"x");
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
var e=[/x/gi.flags,""+/x/gim,/x/g.global].join(" ");delete RegExp.prototype.global,delete RegExp.prototype.unicode,delete RegExp.prototype.ignoreCase,console.log(e),console.log(JSON.stringify(/x/g.flags),/x/gu.flags,/x/gim.flags),console.log(String(/x/g),""+/x/gi,/x/gm+"",/x/gu.toString()),console.log(/x/g.global,/x/i.ignoreCase,!0,"x");
```

## prints {"mode":"copy"}: code

```
var before = [/x/gi.flags, "" + /x/gim, /x/g.global].join(" ");
delete RegExp.prototype.global;
delete RegExp.prototype["unicode"];
function dropIgnoreCase() {
	delete RegExp.prototype.ignoreCase;
}
dropIgnoreCase();
console.log(before);
console.log(JSON.stringify(/x/g.flags), /x/gu.flags, /x/gim.flags);
console.log(String(/x/g), "" + /x/gi, /x/gm + "", /x/gu.toString());
console.log(/x/g.global, /x/i.ignoreCase, /x/m.multiline, /x/.source);

```
