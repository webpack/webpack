## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,22] ,[22,23] name[24,30] )[30,31] {[32,33] if[35,37] ([38,39] name[39,47] ==/!=/===/!==[48,51] name[52,58] )[58,59] throw[60,65] new[66,69] name[70,75] ([75,76] string[76,100|77,99]="decimal result changed" )[100,101] ;[101,102] name[104,111] .[111,112] name[112,115] ([115,116] name[116,122] )[122,123] ;[123,124] }[125,126] name[127,131] ([131,132] string[132,156|133,155]="0.00000000000000000010" ,[156,157] ([158,159] num[159,164] )[164,165] .[165,166] name[166,173] ([173,174] num[174,176] )[176,177] )[177,178] ;[178,179] name[180,184] ([184,185] string[185,206|186,205]="0.00001000000000000" ,[206,207] ([208,209] num[209,216] )[216,217] .[217,218] name[218,225] ([225,226] num[226,228] )[228,229] )[229,230] ;[230,231] name[232,236] ([236,237] string[237,258|238,257]="1.00000000000000000" ,[258,259] ([260,261] num[261,262] )[262,263] .[263,264] name[264,271] ([271,272] num[272,274] )[274,275] )[275,276] ;[276,277] name[278,282] ([282,283] string[283,323|284,322]="10000000000000128.00000000000000000000" ,[323,324] ([325,326] num[326,343] )[343,344] .[344,345] name[345,352] ([352,353] num[353,355] )[355,356] )[356,357] ;[357,358] name[359,363] ([363,364] string[364,389|365,388]="-0.00000000000000000010" ,[389,390] ([391,392] +/-[392,393] num[393,398] )[398,399] .[399,400] name[400,407] ([407,408] num[408,410] )[410,411] )[411,412] ;[412,413] name[414,418] ([418,419] ([419,420] num[420,421] )[421,422] .[422,423] name[423,430] ([430,431] num[431,433] )[433,434] ,[434,435] string[436,457|437,456]="1.00000000000000000" )[457,458] ;[458,459] end=460
```

## parses: tree

```
Program[0,460] sourceType="module"
  body[0]: FunctionDeclaration[0,126]
    id: Identifier[9,13] name="same"
    params[0]: Identifier[14,22] name="expected"
    params[1]: Identifier[24,30] name="actual"
    body: BlockStatement[32,126]
      body[0]: IfStatement[35,102]
        test: BinaryExpression[39,58] operator="!=="
          left: Identifier[39,47] name="expected"
          right: Identifier[52,58] name="actual"
        consequent: ThrowStatement[60,102]
          argument: NewExpression[66,101]
            callee: Identifier[70,75] name="Error"
            arguments: Literal[76,100] value="decimal result changed" raw="\"decimal result changed\""
      body[1]: ExpressionStatement[104,124]
        expression: CallExpression[104,123]
          callee: MemberExpression[104,115]
            object: Identifier[104,111] name="console"
            property: Identifier[112,115] name="log"
          arguments: Identifier[116,122] name="actual"
  body[1]: ExpressionStatement[127,179]
    expression: CallExpression[127,178]
      callee: Identifier[127,131] name="same"
      arguments[0]: Literal[132,156] value="0.00000000000000000010" raw="\"0.00000000000000000010\""
      arguments[1]: CallExpression[158,177]
        callee: MemberExpression[158,173]
          object: Literal[159,164] value=1e-19 raw="1e-19"
          property: Identifier[166,173] name="toFixed"
        arguments: Literal[174,176] value=20 raw="20"
  body[2]: ExpressionStatement[180,231]
    expression: CallExpression[180,230]
      callee: Identifier[180,184] name="same"
      arguments[0]: Literal[185,206] value="0.00001000000000000" raw="\"0.00001000000000000\""
      arguments[1]: CallExpression[208,229]
        callee: MemberExpression[208,225]
          object: Literal[209,216] value=0.00001 raw="0.00001"
          property: Identifier[218,225] name="toFixed"
        arguments: Literal[226,228] value=17 raw="17"
  body[3]: ExpressionStatement[232,277]
    expression: CallExpression[232,276]
      callee: Identifier[232,236] name="same"
      arguments[0]: Literal[237,258] value="1.00000000000000000" raw="\"1.00000000000000000\""
      arguments[1]: CallExpression[260,275]
        callee: MemberExpression[260,271]
          object: Literal[261,262] value=1 raw="1"
          property: Identifier[264,271] name="toFixed"
        arguments: Literal[272,274] value=17 raw="17"
  body[4]: ExpressionStatement[278,358]
    expression: CallExpression[278,357]
      callee: Identifier[278,282] name="same"
      arguments[0]: Literal[283,323] value="10000000000000128.00000000000000000000" raw="\"10000000000000128.00000000000000000000\""
      arguments[1]: CallExpression[325,356]
        callee: MemberExpression[325,352]
          object: Literal[326,343] value=10000000000000128 raw="10000000000000128"
          property: Identifier[345,352] name="toFixed"
        arguments: Literal[353,355] value=20 raw="20"
  body[5]: ExpressionStatement[359,413]
    expression: CallExpression[359,412]
      callee: Identifier[359,363] name="same"
      arguments[0]: Literal[364,389] value="-0.00000000000000000010" raw="\"-0.00000000000000000010\""
      arguments[1]: CallExpression[391,411]
        callee: MemberExpression[391,407]
          object: UnaryExpression[392,398] prefix operator="-"
            argument: Literal[393,398] value=1e-19 raw="1e-19"
          property: Identifier[400,407] name="toFixed"
        arguments: Literal[408,410] value=20 raw="20"
  body[6]: ExpressionStatement[414,459]
    expression: CallExpression[414,458]
      callee: Identifier[414,418] name="same"
      arguments[0]: CallExpression[419,434]
        callee: MemberExpression[419,430]
          object: Literal[420,421] value=1 raw="1"
          property: Identifier[423,430] name="toFixed"
        arguments: Literal[431,433] value=17 raw="17"
      arguments[1]: Literal[436,457] value="1.00000000000000000" raw="\"1.00000000000000000\""
```

## prints {"mode":"beautify"}: code

```
function same(expected, actual) {
  if (expected !== actual) throw new Error("decimal result changed");
  console.log(actual);
}
same("0.00000000000000000010", 1e-19.toFixed(20));
same("0.00001000000000000", 1e-5.toFixed(17));
same("1.00000000000000000", 1..toFixed(17));
same("10000000000000128.00000000000000000000", (0x2386f26fc10080).toFixed(20));
same("-0.00000000000000000010", (-1e-19).toFixed(20));
same(1..toFixed(17), "1.00000000000000000");
```

## prints {"mode":"minify"}: code

```
function same(expected,actual){if(expected!==actual)throw new Error("decimal result changed");console.log(actual)}same("0.00000000000000000010",1e-19.toFixed(20));same("0.00001000000000000",1e-5.toFixed(17));same("1.00000000000000000",1..toFixed(17));same("10000000000000128.00000000000000000000",(0x2386f26fc10080).toFixed(20));same("-0.00000000000000000010",(-1e-19).toFixed(20));same(1..toFixed(17),"1.00000000000000000");
```

## prints {"compress":{"defaults":true,"reduce_vars":false,"reduce_funcs":false,"unsafe":false},"mangle":false,"mode":"minify"}: code

```
function same(expected,actual){if(expected!==actual)throw Error("decimal result changed");console.log(actual)}same("0.00000000000000000010","0.00000000000000000010"),same("0.00001000000000000","0.00001000000000000"),same("1.00000000000000000","1.00000000000000000"),same("10000000000000128.00000000000000000000","10000000000000128.00000000000000000000"),same("-0.00000000000000000010","-0.00000000000000000010"),same("1.00000000000000000","1.00000000000000000");
```

## prints {"mode":"copy"}: code

```
function same(expected, actual) {
 if (expected !== actual) throw new Error("decimal result changed");
 console.log(actual);
}
same("0.00000000000000000010", (1e-19).toFixed(20));
same("0.00001000000000000", (0.00001).toFixed(17));
same("1.00000000000000000", (1).toFixed(17));
same("10000000000000128.00000000000000000000", (10000000000000128).toFixed(20));
same("-0.00000000000000000010", (-1e-19).toFixed(20));
same((1).toFixed(17), "1.00000000000000000");

```
