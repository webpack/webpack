## tokenizes: tokens

```
const[2,7] name[8,9] =[10,11] num[12,13] ;[13,14] comment[20,44|22,42|20,22]/* comment[45,82|47,82|45,47]// if[85,87] ([88,89] true[89,93] )[93,94] {[95,96] name[101,102] ;[102,103] }[106,107] end=108
```

## parses: tree

```
Program[0,108] sourceType="module"
  body[0]: VariableDeclaration[2,14] kind="const"
    declarations: VariableDeclarator[8,13]
      id: Identifier[8,9] name="x"
      init: Literal[12,13] value=0 raw="0"
  body[1]: IfStatement[85,107]
    test: Literal[89,93] value=true raw="true"
    consequent: BlockStatement[95,107]
      body: ExpressionStatement[101,103]
        expression: Identifier[101,102] name="x"
```

## prints {"mode":"beautify"}: code

```
const x = 0;
if (true) {
  x;
}
```

## prints {"mode":"minify"}: code

```
const x=0;if(true){x}
```

## prints {"mode":"copy"}: code

```
  const x = 0;
  
  /* istanbul ignore if */ // debug case currently not triggered
  if (true) {
    x;
  }

```
