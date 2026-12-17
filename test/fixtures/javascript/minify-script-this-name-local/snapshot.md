## tokenizes: tokens

```
comment[0,72|2,72|0,2]// comment[73,77|77,77|73,77]<!-- var[78,81] name[82,88] =[89,90] num[91,92] ;[92,93] function[94,102] name[103,107] ([107,108] name[108,114] )[114,115] {[116,117] return[119,125] name[126,132] +/-[133,134] num[135,136] ;[136,137] }[138,139] name[140,147] .[147,148] name[148,151] ([151,152] this[152,156] .[156,157] name[157,163] ,[163,164] name[165,169] ([169,170] num[170,171] )[171,172] )[172,173] ;[173,174] end=175
```

## parses: tree

```
Program[0,175] sourceType="script"
  body[0]: VariableDeclaration[78,93] kind="var"
    declarations: VariableDeclarator[82,92]
      id: Identifier[82,88] name="shared"
      init: Literal[91,92] value=1 raw="1"
  body[1]: FunctionDeclaration[94,139]
    id: Identifier[103,107] name="read"
    params: Identifier[108,114] name="shared"
    body: BlockStatement[116,139]
      body: ReturnStatement[119,137]
        argument: BinaryExpression[126,136] operator="+"
          left: Identifier[126,132] name="shared"
          right: Literal[135,136] value=1 raw="1"
  body[2]: ExpressionStatement[140,174]
    expression: CallExpression[140,173]
      callee: MemberExpression[140,151]
        object: Identifier[140,147] name="console"
        property: Identifier[148,151] name="log"
      arguments[0]: MemberExpression[152,163]
        object: ThisExpression[152,156]
        property: Identifier[157,163] name="shared"
      arguments[1]: CallExpression[165,172]
        callee: Identifier[165,169] name="read"
        arguments: Literal[170,171] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (2:0)
```

## prints {"mode":"minify","compress":false,"mangle":true,"module":false}: code

```
var shared=1;function read(r){return r+1}console.log(this.shared,read(2));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"passes":2},"mangle":true,"toplevel":true,"module":false}: code

```
var shared=1;console.log(this.shared,3);
```
