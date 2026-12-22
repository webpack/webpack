## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,21] ,[21,22] name[23,31] )[31,32] {[33,34] name[36,43] .[43,44] name[44,47] ([47,48] name[48,54] ==/!=/===/!==[55,58] name[59,67] )[67,68] ;[68,69] }[70,71] name[72,77] ([77,78] ([78,79] num[79,88]=1.2345e+27 )[88,89] .[89,90] name[90,101] ([101,102] num[102,104] )[104,105] ,[105,106] string[107,133|108,132]="1.234499999999999962e+27" )[133,134] ;[134,135] name[136,141] ([141,142] ([142,143] +/-[143,144] num[144,153]=1.2345e+27 )[153,154] .[154,155] name[155,166] ([166,167] num[167,169] )[169,170] ,[170,171] string[172,200|173,199]="-1.2344999999999999618e+27" )[200,201] ;[201,202] name[203,208] ([208,209] ([209,210] num[210,215] )[215,216] .[216,217] name[217,228] ([228,229] num[229,231] )[231,232] ,[232,233] string[234,262|235,261]="9.99999999999999907537e-22" )[262,263] ;[263,264] end=265
```

## parses: tree

```
Program[0,265] sourceType="module"
  body[0]: FunctionDeclaration[0,71]
    id: Identifier[9,14] name="check"
    params[0]: Identifier[15,21] name="actual"
    params[1]: Identifier[23,31] name="expected"
    body: BlockStatement[33,71]
      body: ExpressionStatement[36,69]
        expression: CallExpression[36,68]
          callee: MemberExpression[36,47]
            object: Identifier[36,43] name="console"
            property: Identifier[44,47] name="log"
          arguments: BinaryExpression[48,67] operator="==="
            left: Identifier[48,54] name="actual"
            right: Identifier[59,67] name="expected"
  body[1]: ExpressionStatement[72,135]
    expression: CallExpression[72,134]
      callee: Identifier[72,77] name="check"
      arguments[0]: CallExpression[78,105]
        callee: MemberExpression[78,101]
          object: Literal[79,88] value=1.2345e+27 raw="1.2345e27"
          property: Identifier[90,101] name="toPrecision"
        arguments: Literal[102,104] value=19 raw="19"
      arguments[1]: Literal[107,133] value="1.234499999999999962e+27" raw="\"1.234499999999999962e+27\""
  body[2]: ExpressionStatement[136,202]
    expression: CallExpression[136,201]
      callee: Identifier[136,141] name="check"
      arguments[0]: CallExpression[142,170]
        callee: MemberExpression[142,166]
          object: UnaryExpression[143,153] prefix operator="-"
            argument: Literal[144,153] value=1.2345e+27 raw="1.2345e27"
          property: Identifier[155,166] name="toPrecision"
        arguments: Literal[167,169] value=20 raw="20"
      arguments[1]: Literal[172,200] value="-1.2344999999999999618e+27" raw="\"-1.2344999999999999618e+27\""
  body[3]: ExpressionStatement[203,264]
    expression: CallExpression[203,263]
      callee: Identifier[203,208] name="check"
      arguments[0]: CallExpression[209,232]
        callee: MemberExpression[209,228]
          object: Literal[210,215] value=1e-21 raw="1e-21"
          property: Identifier[217,228] name="toPrecision"
        arguments: Literal[229,231] value=21 raw="21"
      arguments[1]: Literal[234,262] value="9.99999999999999907537e-22" raw="\"9.99999999999999907537e-22\""
```

## prints {"mode":"beautify"}: code

```
function check(actual, expected) {
  console.log(actual === expected);
}
check(12345e23.toPrecision(19), "1.234499999999999962e+27");
check((-12345e23).toPrecision(20), "-1.2344999999999999618e+27");
check(1e-21.toPrecision(21), "9.99999999999999907537e-22");
```

## prints {"mode":"minify"}: code

```
function check(actual,expected){console.log(actual===expected)}check(12345e23.toPrecision(19),"1.234499999999999962e+27");check((-12345e23).toPrecision(20),"-1.2344999999999999618e+27");check(1e-21.toPrecision(21),"9.99999999999999907537e-22");
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020}: code

```
function check(e,c){console.log(e===c)}check(`1.234499999999999962e+27`,`1.234499999999999962e+27`),check(`-1.2344999999999999618e+27`,`-1.2344999999999999618e+27`),check(`9.99999999999999907537e-22`,`9.99999999999999907537e-22`);
```

## prints {"mode":"minify","compress":false,"mangle":false,"ecma":2020}: code

```
function check(actual,expected){console.log(actual===expected)}check(12345e23.toPrecision(19),"1.234499999999999962e+27");check((-12345e23).toPrecision(20),"-1.2344999999999999618e+27");check(1e-21.toPrecision(21),"9.99999999999999907537e-22");
```

## prints {"mode":"copy"}: code

```
function check(actual, expected) {
	console.log(actual === expected);
}
check((1.2345e27).toPrecision(19), "1.234499999999999962e+27");
check((-1.2345e27).toPrecision(20), "-1.2344999999999999618e+27");
check((1e-21).toPrecision(21), "9.99999999999999907537e-22");

```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020}: code

```
function check(e,c){console.log(e===c)}check(`1.234499999999999962e+27`,`1.234499999999999962e+27`),check(`-1.2344999999999999618e+27`,`-1.2344999999999999618e+27`),check(`9.99999999999999907537e-22`,`9.99999999999999907537e-22`);
```
