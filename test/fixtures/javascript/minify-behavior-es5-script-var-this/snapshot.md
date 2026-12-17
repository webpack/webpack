## tokenizes: tokens

```
comment[0,72|2,72|0,2]// comment[73,77|77,77|73,77]<!-- var[78,81] name[82,88] =[89,90] num[91,92] ;[92,93] var[94,97] name[98,103] =[104,105] num[106,107] ;[107,108] name[109,116] .[116,117] name[117,120] ([120,121] this[121,125] .[125,126] name[126,132] ,[132,133] name[134,140] ,[140,141] this[142,146] .[146,147] name[147,152] ,[152,153] name[154,159] )[159,160] ;[160,161] name[162,168] =[169,170] num[171,172] ;[172,173] name[174,181] .[181,182] name[182,185] ([185,186] this[186,190] .[190,191] name[191,197] ,[197,198] name[199,205] )[205,206] ;[206,207] end=208
```

## parses: tree

```
Program[0,208] sourceType="script"
  body[0]: VariableDeclaration[78,93] kind="var"
    declarations: VariableDeclarator[82,92]
      id: Identifier[82,88] name="leaked"
      init: Literal[91,92] value=1 raw="1"
  body[1]: VariableDeclaration[94,108] kind="var"
    declarations: VariableDeclarator[98,107]
      id: Identifier[98,103] name="other"
      init: Literal[106,107] value=2 raw="2"
  body[2]: ExpressionStatement[109,161]
    expression: CallExpression[109,160]
      callee: MemberExpression[109,120]
        object: Identifier[109,116] name="console"
        property: Identifier[117,120] name="log"
      arguments[0]: MemberExpression[121,132]
        object: ThisExpression[121,125]
        property: Identifier[126,132] name="leaked"
      arguments[1]: Identifier[134,140] name="leaked"
      arguments[2]: MemberExpression[142,152]
        object: ThisExpression[142,146]
        property: Identifier[147,152] name="other"
      arguments[3]: Identifier[154,159] name="other"
  body[3]: ExpressionStatement[162,173]
    expression: AssignmentExpression[162,172] operator="="
      left: Identifier[162,168] name="leaked"
      right: Literal[171,172] value=3 raw="3"
  body[4]: ExpressionStatement[174,207]
    expression: CallExpression[174,206]
      callee: MemberExpression[174,185]
        object: Identifier[174,181] name="console"
        property: Identifier[182,185] name="log"
      arguments[0]: MemberExpression[186,197]
        object: ThisExpression[186,190]
        property: Identifier[191,197] name="leaked"
      arguments[1]: Identifier[199,205] name="leaked"
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (2:0)
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":false}: code

```
var leaked=1;var other=2;console.log(this.leaked,leaked,this.other,other);leaked=3;console.log(this.leaked,leaked);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false},"mangle":false,"module":false}: code

```
var leaked=1,other=2;console.log(this.leaked,leaked,this.other,other),leaked=3,console.log(this.leaked,leaked);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"passes":2},"mangle":true,"toplevel":true,"module":false}: code

```
var leaked=1,other=2;console.log(this.leaked,leaked,this.other,other),leaked=3,console.log(this.leaked,leaked);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"side_effects":false,"directives":false},"mangle":false,"module":false}: code

```
var leaked=1,other=2;console.log(this.leaked,leaked,this.other,other),leaked=3,console.log(this.leaked,leaked);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"sequences":false},"mangle":true,"ecma":2020,"format":{"semicolons":false},"module":false}: code

```
var leaked=1,other=2
console.log(this.leaked,leaked,this.other,other)
leaked=3
console.log(this.leaked,leaked)

```
