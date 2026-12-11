## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] num[10,11] ;[11,12] name[13,18] :[18,19] while[20,25] ([26,27] true[27,31] )[31,32] {[33,34] name[35,42] .[42,43] name[43,46] ([46,47] name[47,50] )[50,51] ;[51,52] break[53,58] ;[58,59] }[60,61] end=61
```

## parses: tree

```
Program[0,61] sourceType="module"
  body[0]: VariableDeclaration[0,12] kind="var"
    declarations: VariableDeclarator[4,11]
      id: Identifier[4,7] name="foo"
      init: Literal[10,11] value=5 raw="5"
  body[1]: LabeledStatement[13,61]
    label: Identifier[13,18] name="label"
    body: WhileStatement[20,61]
      test: Literal[27,31] value=true raw="true"
      body: BlockStatement[33,61]
        body[0]: ExpressionStatement[35,52]
          expression: CallExpression[35,51]
            callee: MemberExpression[35,46]
              object: Identifier[35,42] name="console"
              property: Identifier[43,46] name="log"
            arguments: Identifier[47,50] name="foo"
        body[1]: BreakStatement[53,59]
```

## prints {"mode":"beautify"}: code

```
var foo = 5;
label: while (true) {
  console.log(foo);
  break;
}
```

## prints {"mode":"minify"}: code

```
var foo=5;label:while(true){console.log(foo);break}
```

## prints {"mode":"copy"}: code

```
var foo = 5; label: while (true) { console.log(foo); break; }
```
