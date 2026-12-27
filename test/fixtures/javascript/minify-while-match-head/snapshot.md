## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] string[13,15|14,14]="" ,[15,16] name[17,22] ;[22,23] while[24,29] ([30,31] ([31,32] name[32,37] =[38,39] regexp[40,43|41,42]=/a/ .[43,44] name[44,48] ([48,49] string[49,52|50,51]="b" )[52,53] )[53,54] ==/!=/===/!==[55,58] null[59,63] )[63,64] name[65,71] _=[72,74] name[75,80] [[80,81] num[81,82] ][82,83] ;[83,84] while[85,90] ([91,92] name[92,98] .[98,99] name[99,105] </>/<=/>=[106,107] num[108,109] )[109,110] name[111,117] _=[118,120] string[121,124|122,123]="a" ;[124,125] while[126,131] ([132,133] name[133,139] .[139,140] name[140,146] </>/<=/>=[147,148] num[149,150] )[150,151] name[152,158] _=[159,161] string[162,165|163,164]="b" ;[165,166] while[167,172] ([173,174] name[174,180] .[180,181] name[181,187] </>/<=/>=[188,189] num[190,191] )[191,192] name[193,199] _=[200,202] string[203,206|204,205]="c" ;[206,207] while[208,213] ([214,215] name[215,221] .[221,222] name[222,228] </>/<=/>=[229,230] num[231,232] )[232,233] name[234,240] _=[241,243] string[244,247|245,246]="d" ;[247,248] while[249,254] ([255,256] name[256,262] .[262,263] name[263,269] </>/<=/>=[270,271] num[272,273] )[273,274] name[275,281] _=[282,284] string[285,288|286,287]="e" ;[288,289] name[290,297] .[297,298] name[298,301] ([301,302] name[302,308] )[308,309] ;[309,310] end=311
```

## parses: tree

```
Program[0,311] sourceType="module"
  body[0]: VariableDeclaration[0,23] kind="var"
    declarations[0]: VariableDeclarator[4,15]
      id: Identifier[4,10] name="result"
      init: Literal[13,15] raw="\"\""
    declarations[1]: VariableDeclarator[17,22]
      id: Identifier[17,22] name="match"
  body[1]: WhileStatement[24,84]
    test: BinaryExpression[31,63] operator="!=="
      left: AssignmentExpression[32,53] operator="="
        left: Identifier[32,37] name="match"
        right: CallExpression[40,53]
          callee: MemberExpression[40,48]
            object: Literal[40,43] raw="/a/"
            property: Identifier[44,48] name="exec"
          arguments: Literal[49,52] value="b" raw="\"b\""
      right: Literal[59,63] raw="null"
    body: ExpressionStatement[65,84]
      expression: AssignmentExpression[65,83] operator="+="
        left: Identifier[65,71] name="result"
        right: MemberExpression[75,83] computed
          object: Identifier[75,80] name="match"
          property: Literal[81,82] value=0 raw="0"
  body[2]: WhileStatement[85,125]
    test: BinaryExpression[92,109] operator="<"
      left: MemberExpression[92,105]
        object: Identifier[92,98] name="result"
        property: Identifier[99,105] name="length"
      right: Literal[108,109] value=1 raw="1"
    body: ExpressionStatement[111,125]
      expression: AssignmentExpression[111,124] operator="+="
        left: Identifier[111,117] name="result"
        right: Literal[121,124] value="a" raw="\"a\""
  body[3]: WhileStatement[126,166]
    test: BinaryExpression[133,150] operator="<"
      left: MemberExpression[133,146]
        object: Identifier[133,139] name="result"
        property: Identifier[140,146] name="length"
      right: Literal[149,150] value=2 raw="2"
    body: ExpressionStatement[152,166]
      expression: AssignmentExpression[152,165] operator="+="
        left: Identifier[152,158] name="result"
        right: Literal[162,165] value="b" raw="\"b\""
  body[4]: WhileStatement[167,207]
    test: BinaryExpression[174,191] operator="<"
      left: MemberExpression[174,187]
        object: Identifier[174,180] name="result"
        property: Identifier[181,187] name="length"
      right: Literal[190,191] value=3 raw="3"
    body: ExpressionStatement[193,207]
      expression: AssignmentExpression[193,206] operator="+="
        left: Identifier[193,199] name="result"
        right: Literal[203,206] value="c" raw="\"c\""
  body[5]: WhileStatement[208,248]
    test: BinaryExpression[215,232] operator="<"
      left: MemberExpression[215,228]
        object: Identifier[215,221] name="result"
        property: Identifier[222,228] name="length"
      right: Literal[231,232] value=4 raw="4"
    body: ExpressionStatement[234,248]
      expression: AssignmentExpression[234,247] operator="+="
        left: Identifier[234,240] name="result"
        right: Literal[244,247] value="d" raw="\"d\""
  body[6]: WhileStatement[249,289]
    test: BinaryExpression[256,273] operator="<"
      left: MemberExpression[256,269]
        object: Identifier[256,262] name="result"
        property: Identifier[263,269] name="length"
      right: Literal[272,273] value=5 raw="5"
    body: ExpressionStatement[275,289]
      expression: AssignmentExpression[275,288] operator="+="
        left: Identifier[275,281] name="result"
        right: Literal[285,288] value="e" raw="\"e\""
  body[7]: ExpressionStatement[290,310]
    expression: CallExpression[290,309]
      callee: MemberExpression[290,301]
        object: Identifier[290,297] name="console"
        property: Identifier[298,301] name="log"
      arguments: Identifier[302,308] name="result"
```

## prints {"mode":"beautify"}: code

```
var result = "", match;
while ((match = /a/.exec("b")) !== null) result += match[0];
while (result.length < 1) result += "a";
while (result.length < 2) result += "b";
while (result.length < 3) result += "c";
while (result.length < 4) result += "d";
while (result.length < 5) result += "e";
console.log(result);
```

## prints {"mode":"minify"}: code

```
var result="",match;while((match=/a/.exec("b"))!==null)result+=match[0];while(result.length<1)result+="a";while(result.length<2)result+="b";while(result.length<3)result+="c";while(result.length<4)result+="d";while(result.length<5)result+="e";console.log(result);
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020}: code

```
for(var result=``,match;(match=/a/.exec(`b`))!==null;)result+=match[0];while(result.length<1)result+=`a`;while(result.length<2)result+=`b`;while(result.length<3)result+=`c`;while(result.length<4)result+=`d`;while(result.length<5)result+=`e`;console.log(result);
```

## prints {"mode":"copy"}: code

```
var result = "", match;
while ((match = /a/.exec("b")) !== null) result += match[0];
while (result.length < 1) result += "a";
while (result.length < 2) result += "b";
while (result.length < 3) result += "c";
while (result.length < 4) result += "d";
while (result.length < 5) result += "e";
console.log(result);

```
