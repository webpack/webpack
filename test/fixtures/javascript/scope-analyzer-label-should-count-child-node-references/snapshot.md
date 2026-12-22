## tokenizes: tokens

```
var[5,8] name[9,12] =[13,14] num[15,16] ;[16,17] name[23,28] :[28,29] while[30,35] ([36,37] true[37,41] )[41,42] {[43,44] name[51,58] .[58,59] name[59,62] ([62,63] name[63,66] )[66,67] ;[67,68] break[75,80] ;[80,81] }[86,87] end=91
```

## parses: tree

```
Program[0,91] sourceType="module"
  body[0]: VariableDeclaration[5,17] kind="var"
    declarations: VariableDeclarator[9,16]
      id: Identifier[9,12] name="foo"
      init: Literal[15,16] value=5 raw="5"
  body[1]: LabeledStatement[23,87]
    label: Identifier[23,28] name="label"
    body: WhileStatement[30,87]
      test: Literal[37,41] value=true raw="true"
      body: BlockStatement[43,87]
        body[0]: ExpressionStatement[51,68]
          expression: CallExpression[51,67]
            callee: MemberExpression[51,62]
              object: Identifier[51,58] name="console"
              property: Identifier[59,62] name="log"
            arguments: Identifier[63,66] name="foo"
        body[1]: BreakStatement[75,81]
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

				var foo = 5;

				label: while (true) {
				  console.log(foo);
				  break;
				}
			
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    foo [9,12] <- 9#1 63#1
free: console 51#1
```
