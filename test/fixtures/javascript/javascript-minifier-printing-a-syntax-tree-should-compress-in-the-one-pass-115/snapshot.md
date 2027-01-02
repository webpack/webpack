## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] if[15,17] ([18,19] name[19,20] )[20,21] name[22,23] ([23,24] )[24,25] ;[25,26] else[27,31] name[32,33] ([33,34] )[34,35] ;[35,36] name[37,41] .[41,42] name[42,44] ;[44,45] name[46,47] +/-[48,49] num[50,51] }[52,53] end=53
```

## parses: tree

```
Program[0,53] sourceType="module"
  body: FunctionDeclaration[0,53]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,53]
      body[0]: IfStatement[15,36]
        test: Identifier[19,20] name="a"
        consequent: ExpressionStatement[22,26]
          expression: CallExpression[22,25]
            callee: Identifier[22,23] name="x"
        alternate: ExpressionStatement[32,36]
          expression: CallExpression[32,35]
            callee: Identifier[32,33] name="y"
      body[1]: ExpressionStatement[37,45]
        expression: MemberExpression[37,44]
          object: Identifier[37,41] name="Math"
          property: Identifier[42,44] name="PI"
      body[2]: ExpressionStatement[46,51]
        expression: BinaryExpression[46,51] operator="-"
          left: Identifier[46,47] name="a"
          right: Literal[50,51] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  if (a) x(); else y();
  Math.PI;
  a - 1;
}
```

## prints {"mode":"minify"}: code

```
function f(a){if(a)x();else y();Math.PI;a-1}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
function f(a){a?x():y(),a-1}
```

## prints {"mode":"copy"}: code

```
function f(a){ if (a) x(); else y(); Math.PI; a - 1 }
```
