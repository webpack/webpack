## tokenizes: tokens

```
comment[0,21|2,21|0,2]// var[22,25] name[26,27] =[28,29] name[30,31] =>[32,34] num[35,36] ?[37,38] num[39,40] :[41,42] num[43,44] ;[44,45] var[46,49] name[50,51] =[52,53] name[54,55] </>/<=/>=[56,58] num[59,60] ?[61,62] num[63,64] :[65,66] num[67,68] ;[68,69] end=70
```

## parses: tree

```
Program[0,70] sourceType="module"
  body[0]: VariableDeclaration[22,45] kind="var"
    declarations: VariableDeclarator[26,44]
      id: Identifier[26,27] name="x"
      init: ArrowFunctionExpression[30,44] expression
        params: Identifier[30,31] name="a"
        body: ConditionalExpression[35,44]
          test: Literal[35,36] value=1 raw="1"
          consequent: Literal[39,40] value=2 raw="2"
          alternate: Literal[43,44] value=3 raw="3"
  body[1]: VariableDeclaration[46,69] kind="var"
    declarations: VariableDeclarator[50,68]
      id: Identifier[50,51] name="x"
      init: ConditionalExpression[54,68]
        test: BinaryExpression[54,60] operator="<="
          left: Identifier[54,55] name="a"
          right: Literal[59,60] value=1 raw="1"
        consequent: Literal[63,64] value=2 raw="2"
        alternate: Literal[67,68] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
var x = (a) => 1 ? 2 : 3;
var x = a <= 1 ? 2 : 3;
```

## prints {"mode":"minify"}: code

```
var x=a=>1?2:3;var x=a<=1?2:3;
```

## prints {"mode":"copy"}: code

```
// no-confusing-arrow
var x = a => 1 ? 2 : 3;
var x = a <= 1 ? 2 : 3;

```
