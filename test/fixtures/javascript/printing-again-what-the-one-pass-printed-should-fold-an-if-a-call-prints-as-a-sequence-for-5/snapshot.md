## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] ([16,17] {[17,18] name[19,20] :[20,21] name[22,23] ([23,24] )[24,25] }[26,27] )[27,28] .[28,29] name[29,30] .[30,31] name[31,32] ([32,33] )[33,34] ;[34,35] return[37,43] num[44,45] ;[45,46] }[47,48] if[49,51] ([52,53] name[53,54] ([54,55] )[55,56] )[56,57] name[58,59] ([59,60] )[60,61] ;[61,62] end=63
```

## parses: tree

```
Program[0,63] sourceType="module"
  body[0]: FunctionDeclaration[0,48]
    id: Identifier[9,10] name="m"
    body: BlockStatement[13,48]
      body[0]: ExpressionStatement[16,35]
        expression: CallExpression[16,34]
          callee: MemberExpression[16,32]
            object: MemberExpression[16,30]
              object: ObjectExpression[17,27]
                properties: Property[19,25] kind="init"
                  key: Identifier[19,20] name="a"
                  value: CallExpression[22,25]
                    callee: Identifier[22,23] name="g"
              property: Identifier[29,30] name="b"
            property: Identifier[31,32] name="c"
      body[1]: ReturnStatement[37,46]
        argument: Literal[44,45] value=1 raw="1"
  body[1]: IfStatement[49,62]
    test: CallExpression[53,56]
      callee: Identifier[53,54] name="m"
    consequent: ExpressionStatement[58,62]
      expression: CallExpression[58,61]
        callee: Identifier[58,59] name="x"
```

## prints {"mode":"beautify"}: code

```
function m() {
  ({ a: g() }).b.c();
  return 1;
}
if (m()) x();
```

## prints {"mode":"minify"}: code

```
function m(){({a:g()}).b.c();return 1}if(m())x();
```

## prints {"mode":"copy"}: code

```
function m() {
	({ a: g() }).b.c();
	return 1;
}
if (m()) x();

```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true,"sourceType":"module","toplevel":true}: code

```
({a:g()}).b.c(),x();
```
