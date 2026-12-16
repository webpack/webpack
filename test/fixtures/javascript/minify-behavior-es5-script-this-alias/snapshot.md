## tokenizes: tokens

```
comment[0,72|2,72|0,2]// comment[73,77|77,77|73,77]<!-- var[78,81] name[82,88] =[89,90] num[91,92] ;[92,93] var[94,97] name[98,103] =[104,105] this[106,110] ;[110,111] name[112,119] .[119,120] name[120,123] ([123,124] name[124,129] .[129,130] name[130,136] ,[136,137] ([138,139] num[139,140] ,[140,141] this[142,146] )[146,147] .[147,148] name[148,154] )[154,155] ;[155,156] end=157
```

## parses: tree

```
Program[0,157] sourceType="script"
  body[0]: VariableDeclaration[78,93] kind="var"
    declarations: VariableDeclarator[82,92]
      id: Identifier[82,88] name="leaked"
      init: Literal[91,92] value=1 raw="1"
  body[1]: VariableDeclaration[94,111] kind="var"
    declarations: VariableDeclarator[98,110]
      id: Identifier[98,103] name="alias"
      init: ThisExpression[106,110]
  body[2]: ExpressionStatement[112,156]
    expression: CallExpression[112,155]
      callee: MemberExpression[112,123]
        object: Identifier[112,119] name="console"
        property: Identifier[120,123] name="log"
      arguments[0]: MemberExpression[124,136]
        object: Identifier[124,129] name="alias"
        property: Identifier[130,136] name="leaked"
      arguments[1]: MemberExpression[138,154]
        object: SequenceExpression[139,146]
          expressions[0]: Literal[139,140] value=0 raw="0"
          expressions[1]: ThisExpression[142,146]
        property: Identifier[148,154] name="leaked"
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (2:0)
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":false}: code

```
var leaked=1;var alias=this;console.log(alias.leaked,(0,this).leaked);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false},"mangle":false,"module":false}: code

```
var leaked=1,alias=this;console.log(alias.leaked,this.leaked);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"passes":2},"mangle":true,"toplevel":true,"module":false}: code

```
var leaked=1,alias=this;console.log(alias.leaked,this.leaked);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"side_effects":false,"directives":false},"mangle":false,"module":false}: code

```
var leaked=1,alias=this;console.log(alias.leaked,(0,this).leaked);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"sequences":false},"mangle":true,"ecma":2020,"format":{"semicolons":false},"module":false}: code

```
var leaked=1,alias=this
console.log(alias.leaked,this.leaked)

```
