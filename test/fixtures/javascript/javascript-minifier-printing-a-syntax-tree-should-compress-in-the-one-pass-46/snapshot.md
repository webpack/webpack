## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[14,17] name[18,19] =[20,21] num[22,23] ,[23,24] name[25,26] =[27,28] num[29,30] ;[30,31] var[32,35] name[36,37] =[38,39] name[40,41] ||[42,44] name[45,46] ,[46,47] name[48,49] =[50,51] name[52,53] ?[54,55] name[56,57] :[58,59] num[60,61] ,[61,62] name[63,64] =[65,66] !/~[67,68] name[68,69] ,[69,70] name[71,72] =[73,74] ([75,76] name[76,77] ,[77,78] name[79,80] )[80,81] ;[81,82] }[83,84] end=84
```

## parses: tree

```
Program[0,84] sourceType="module"
  body: FunctionDeclaration[0,84]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,84]
      body[0]: VariableDeclaration[14,31] kind="var"
        declarations[0]: VariableDeclarator[18,23]
          id: Identifier[18,19] name="x"
          init: Literal[22,23] value=1 raw="1"
        declarations[1]: VariableDeclarator[25,30]
          id: Identifier[25,26] name="y"
          init: Literal[29,30] value=2 raw="2"
      body[1]: VariableDeclaration[32,82] kind="var"
        declarations[0]: VariableDeclarator[36,46]
          id: Identifier[36,37] name="u"
          init: LogicalExpression[40,46] operator="||"
            left: Identifier[40,41] name="x"
            right: Identifier[45,46] name="y"
        declarations[1]: VariableDeclarator[48,61]
          id: Identifier[48,49] name="v"
          init: ConditionalExpression[52,61]
            test: Identifier[52,53] name="x"
            consequent: Identifier[56,57] name="y"
            alternate: Literal[60,61] value=1 raw="1"
        declarations[2]: VariableDeclarator[63,69]
          id: Identifier[63,64] name="w"
          init: UnaryExpression[67,69] prefix operator="!"
            argument: Identifier[68,69] name="x"
        declarations[3]: VariableDeclarator[71,81]
          id: Identifier[71,72] name="q"
          init: SequenceExpression[76,80]
            expressions[0]: Identifier[76,77] name="x"
            expressions[1]: Identifier[79,80] name="y"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var x = 1, y = 2;
  var u = x || y, v = x ? y : 1, w = !x, q = (x, y);
}
```

## prints {"mode":"minify"}: code

```
function f(){var x=1,y=2;var u=x||y,v=x?y:1,w=!x,q=(x,y)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){}
```

## prints {"mode":"copy"}: code

```
function f(){ var x = 1, y = 2; var u = x || y, v = x ? y : 1, w = !x, q = (x, y); }
```
