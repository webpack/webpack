## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] if[13,15] ([15,16] name[16,17] )[17,18] throw[18,23] num[24,25] ;[25,26] if[26,28] ([28,29] name[29,30] )[30,31] throw[31,36] num[37,38] ;[38,39] if[39,41] ([41,42] name[42,43] )[43,44] throw[44,49] num[50,51] ;[51,52] name[52,53] ([53,54] )[54,55] }[55,56] if[56,58] ([58,59] name[59,60] )[60,61] throw[61,66] name[67,68] ;[68,69] if[69,71] ([71,72] name[72,73] )[73,74] throw[74,79] name[80,81] end=81
```

## parses: tree

```
Program[0,81] sourceType="module"
  body[0]: FunctionDeclaration[0,56]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,56]
      body[0]: IfStatement[13,26]
        test: Identifier[16,17] name="x"
        consequent: ThrowStatement[18,26]
          argument: Literal[24,25] value=1 raw="1"
      body[1]: IfStatement[26,39]
        test: Identifier[29,30] name="y"
        consequent: ThrowStatement[31,39]
          argument: Literal[37,38] value=1 raw="1"
      body[2]: IfStatement[39,52]
        test: Identifier[42,43] name="z"
        consequent: ThrowStatement[44,52]
          argument: Literal[50,51] value=1 raw="1"
      body[3]: ExpressionStatement[52,55]
        expression: CallExpression[52,55]
          callee: Identifier[52,53] name="g"
  body[1]: IfStatement[56,69]
    test: Identifier[59,60] name="a"
    consequent: ThrowStatement[61,69]
      argument: Identifier[67,68] name="c"
  body[2]: IfStatement[69,81]
    test: Identifier[72,73] name="b"
    consequent: ThrowStatement[74,81]
      argument: Identifier[80,81] name="d"
```

## prints {"mode":"beautify"}: code

```
function f() {
  if (x) throw 1;
  if (y) throw 1;
  if (z) throw 1;
  g();
}
if (a) throw c;
if (b) throw d;
```

## prints {"mode":"minify"}: code

```
function f(){if(x)throw 1;if(y)throw 1;if(z)throw 1;g()}if(a)throw c;if(b)throw d;
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){if(x||y||z)throw 1;g()}if(a)throw c;if(b)throw d;
```

## prints {"mode":"copy"}: code

```
function f(){if(x)throw 1;if(y)throw 1;if(z)throw 1;g()}if(a)throw c;if(b)throw d
```
