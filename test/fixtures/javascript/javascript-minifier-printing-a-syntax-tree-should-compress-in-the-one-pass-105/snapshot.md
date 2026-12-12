## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] if[15,17] ([18,19] name[19,20] )[20,21] comment[22,30|24,28|22,24]/* name[31,32] ([32,33] )[33,34] ;[34,35] else[36,40] name[41,42] ([42,43] )[43,44] ;[44,45] if[46,48] ([49,50] name[50,51] )[51,52] {[53,54] name[55,56] ([56,57] )[57,58] comment[59,67|61,65|59,61]/* }[68,69] else[70,74] name[75,76] ([76,77] )[77,78] ;[78,79] if[80,82] ([83,84] name[84,85] )[85,86] return[87,93] num[94,95] ;[95,96] comment[97,105|99,103|97,99]/* return[106,112] num[113,114] }[115,116] end=116
```

## parses: tree

```
Program[0,116] sourceType="module"
  body: FunctionDeclaration[0,116]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,116]
      body[0]: IfStatement[15,45]
        test: Identifier[19,20] name="a"
        consequent: ExpressionStatement[31,35]
          expression: CallExpression[31,34]
            callee: Identifier[31,32] name="x"
        alternate: ExpressionStatement[41,45]
          expression: CallExpression[41,44]
            callee: Identifier[41,42] name="y"
      body[1]: IfStatement[46,79]
        test: Identifier[50,51] name="a"
        consequent: BlockStatement[53,69]
          body: ExpressionStatement[55,58]
            expression: CallExpression[55,58]
              callee: Identifier[55,56] name="x"
        alternate: ExpressionStatement[75,79]
          expression: CallExpression[75,78]
            callee: Identifier[75,76] name="y"
      body[2]: IfStatement[80,96]
        test: Identifier[84,85] name="a"
        consequent: ReturnStatement[87,96]
          argument: Literal[94,95] value=1 raw="1"
      body[3]: ReturnStatement[106,114]
        argument: Literal[113,114] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  if (a) x(); else y();
  if (a) {
    x();
  } else y();
  if (a) return 1;
  return 2;
}
```

## prints {"mode":"minify"}: code

```
function f(a){if(a)x();else y();if(a){x()}else y();if(a)return 1;return 2}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(e){if(e)/*! c */x();else y();if(e){x()/*! d */}else y();if(e)return 1;/*! e */return 2}
```

## prints {"mode":"copy"}: code

```
function f(a){ if (a) /*! c */ x(); else y(); if (a) { x() /*! d */ } else y(); if (a) return 1; /*! e */ return 2 }
```
