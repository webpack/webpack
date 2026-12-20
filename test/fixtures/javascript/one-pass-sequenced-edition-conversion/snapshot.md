## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] name[16,23] .[23,24] name[24,27] ([27,28] string[28,31|29,30]="g" )[31,32] ;[32,33] }[34,35] if[36,38] ([39,40] ([40,41] name[41,42] ([42,43] )[43,44] ,[44,45] string[46,51|47,50]="0b1" )[51,52] ==/!=/===/!==[53,55] num[56,57] )[57,58] name[59,66] .[66,67] name[67,70] ([70,71] string[71,75|72,74]="ne" )[75,76] ;[76,77] else[78,82] name[83,90] .[90,91] name[91,94] ([94,95] string[95,99|96,98]="eq" )[99,100] ;[100,101] name[102,109] .[109,110] name[110,113] ([113,114] ([114,115] name[115,116] ([116,117] )[117,118] ,[118,119] string[120,125|121,124]="0o7" )[125,126] ==/!=/===/!==[127,129] num[130,131] ?[132,133] string[134,137|135,136]="y" :[138,139] string[140,143|141,142]="n" )[143,144] ;[144,145] name[146,153] .[153,154] name[154,157] ([157,158] ([158,159] name[159,160] ([160,161] )[161,162] ,[162,163] string[164,169|165,168]="0b1" )[169,170] </>/<=/>=[171,172] num[173,174] &&[175,177] string[178,182|179,181]="lt" )[182,183] ;[183,184] name[185,192] .[192,193] name[193,196] ([196,197] ([197,198] name[198,199] ([199,200] )[200,201] ,[201,202] string[203,208|204,207]="0b1" )[208,209] +/-[210,211] num[212,213] ?[214,215] string[216,224|217,223]="joined" :[225,226] string[227,234|228,233]="empty" )[234,235] ;[235,236] name[237,244] .[244,245] name[245,248] ([248,249] ([249,250] name[250,251] ([251,252] )[252,253] ,[253,254] string[255,260|256,259]="0b1" )[260,261] ==/!=/===/!==[262,265] num[266,267] ?[268,269] string[270,273|271,272]="s" :[274,275] string[276,279|277,278]="t" )[279,280] ;[280,281] end=282
```

## parses: tree

```
Program[0,282] sourceType="module"
  body[0]: FunctionDeclaration[0,35]
    id: Identifier[9,10] name="g"
    body: BlockStatement[13,35]
      body: ExpressionStatement[16,33]
        expression: CallExpression[16,32]
          callee: MemberExpression[16,27]
            object: Identifier[16,23] name="console"
            property: Identifier[24,27] name="log"
          arguments: Literal[28,31] value="g" raw="\"g\""
  body[1]: IfStatement[36,101]
    test: BinaryExpression[40,57] operator="!="
      left: SequenceExpression[41,51]
        expressions[0]: CallExpression[41,44]
          callee: Identifier[41,42] name="g"
        expressions[1]: Literal[46,51] value="0b1" raw="\"0b1\""
      right: Literal[56,57] value=1 raw="1"
    consequent: ExpressionStatement[59,77]
      expression: CallExpression[59,76]
        callee: MemberExpression[59,70]
          object: Identifier[59,66] name="console"
          property: Identifier[67,70] name="log"
        arguments: Literal[71,75] value="ne" raw="\"ne\""
    alternate: ExpressionStatement[83,101]
      expression: CallExpression[83,100]
        callee: MemberExpression[83,94]
          object: Identifier[83,90] name="console"
          property: Identifier[91,94] name="log"
        arguments: Literal[95,99] value="eq" raw="\"eq\""
  body[2]: ExpressionStatement[102,145]
    expression: CallExpression[102,144]
      callee: MemberExpression[102,113]
        object: Identifier[102,109] name="console"
        property: Identifier[110,113] name="log"
      arguments: ConditionalExpression[114,143]
        test: BinaryExpression[114,131] operator="=="
          left: SequenceExpression[115,125]
            expressions[0]: CallExpression[115,118]
              callee: Identifier[115,116] name="g"
            expressions[1]: Literal[120,125] value="0o7" raw="\"0o7\""
          right: Literal[130,131] value=7 raw="7"
        consequent: Literal[134,137] value="y" raw="\"y\""
        alternate: Literal[140,143] value="n" raw="\"n\""
  body[3]: ExpressionStatement[146,184]
    expression: CallExpression[146,183]
      callee: MemberExpression[146,157]
        object: Identifier[146,153] name="console"
        property: Identifier[154,157] name="log"
      arguments: LogicalExpression[158,182] operator="&&"
        left: BinaryExpression[158,174] operator="<"
          left: SequenceExpression[159,169]
            expressions[0]: CallExpression[159,162]
              callee: Identifier[159,160] name="g"
            expressions[1]: Literal[164,169] value="0b1" raw="\"0b1\""
          right: Literal[173,174] value=2 raw="2"
        right: Literal[178,182] value="lt" raw="\"lt\""
  body[4]: ExpressionStatement[185,236]
    expression: CallExpression[185,235]
      callee: MemberExpression[185,196]
        object: Identifier[185,192] name="console"
        property: Identifier[193,196] name="log"
      arguments: ConditionalExpression[197,234]
        test: BinaryExpression[197,213] operator="+"
          left: SequenceExpression[198,208]
            expressions[0]: CallExpression[198,201]
              callee: Identifier[198,199] name="g"
            expressions[1]: Literal[203,208] value="0b1" raw="\"0b1\""
          right: Literal[212,213] value=1 raw="1"
        consequent: Literal[216,224] value="joined" raw="\"joined\""
        alternate: Literal[227,234] value="empty" raw="\"empty\""
  body[5]: ExpressionStatement[237,281]
    expression: CallExpression[237,280]
      callee: MemberExpression[237,248]
        object: Identifier[237,244] name="console"
        property: Identifier[245,248] name="log"
      arguments: ConditionalExpression[249,279]
        test: BinaryExpression[249,267] operator="==="
          left: SequenceExpression[250,260]
            expressions[0]: CallExpression[250,253]
              callee: Identifier[250,251] name="g"
            expressions[1]: Literal[255,260] value="0b1" raw="\"0b1\""
          right: Literal[266,267] value=1 raw="1"
        consequent: Literal[270,273] value="s" raw="\"s\""
        alternate: Literal[276,279] value="t" raw="\"t\""
```

## prints {"mode":"beautify"}: code

```
function g() {
  console.log("g");
}
if ((g(), "0b1") != 1) console.log("ne"); else console.log("eq");
console.log((g(), "0o7") == 7 ? "y" : "n");
console.log((g(), "0b1") < 2 && "lt");
console.log((g(), "0b1") + 1 ? "joined" : "empty");
console.log((g(), "0b1") === 1 ? "s" : "t");
```

## prints {"mode":"minify"}: code

```
function g(){console.log("g")}if((g(),"0b1")!=1)console.log("ne");else console.log("eq");console.log((g(),"0o7")==7?"y":"n");console.log((g(),"0b1")<2&&"lt");console.log((g(),"0b1")+1?"joined":"empty");console.log((g(),"0b1")===1?"s":"t");
```

## prints {"mode":"minify","compress":{"toplevel":true,"builtinsEcma":5},"mangle":false}: code

```
function g(){console.log("g")}(g(),"0b1")!=1?console.log("ne"):console.log("eq"),console.log((g(),"0o7")==7?"y":"n"),console.log((g(),"0b1")<2&&"lt"),console.log((g(),"joined")),console.log((g(),"t"));
```

## prints {"mode":"minify","compress":{"builtinsEcma":2015},"mangle":false}: code

```
function g(){console.log("g")}g(),console.log("eq"),console.log((g(),"y")),console.log((g(),"0b1")<2&&"lt"),console.log((g(),"joined")),console.log((g(),"t"));
```

## prints {"mode":"copy"}: code

```
function g() {
	console.log("g");
}
if ((g(), "0b1") != 1) console.log("ne");
else console.log("eq");
console.log((g(), "0o7") == 7 ? "y" : "n");
console.log((g(), "0b1") < 2 && "lt");
console.log((g(), "0b1") + 1 ? "joined" : "empty");
console.log((g(), "0b1") === 1 ? "s" : "t");

```
