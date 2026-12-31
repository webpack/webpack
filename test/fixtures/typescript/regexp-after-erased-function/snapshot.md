## blanks: code

```
function f()       {}
/re/g.test(z);
let x = y       
/re/g.test(z);

```

## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[19,20] }[20,21] regexp[22,27|23,25|26,27]=/re/g .[27,28] name[28,32] ([32,33] name[33,34] )[34,35] ;[35,36] name[37,40] name[41,42] =[43,44] name[45,46] /[54,55] name[55,57] /[57,58] name[58,59] .[59,60] name[60,64] ([64,65] name[65,66] )[66,67] ;[67,68] end=69
```

## parses: tree

```
Program[0,69] sourceType="module"
  body[0]: FunctionDeclaration[0,21]
    id: Identifier[9,10] name="f"
    body: BlockStatement[19,21]
  body[1]: ExpressionStatement[22,36]
    expression: CallExpression[22,35]
      callee: MemberExpression[22,32]
        object: Literal[22,27] raw="/re/g"
        property: Identifier[28,32] name="test"
      arguments: Identifier[33,34] name="z"
  body[2]: VariableDeclaration[37,68] kind="let"
    declarations: VariableDeclarator[41,67]
      id: Identifier[41,42] name="x"
      init: BinaryExpression[45,67] operator="/"
        left: BinaryExpression[45,57] operator="/"
          left: Identifier[45,46] name="y"
          right: Identifier[55,57] name="re"
        right: CallExpression[58,67]
          callee: MemberExpression[58,64]
            object: Identifier[58,59] name="g"
            property: Identifier[60,64] name="test"
          arguments: Identifier[65,66] name="z"
```

## prints {"mode":"beautify"}: code

```
function f() {}
/re/g.test(z);
let x = y / re / g.test(z);
```

## prints {"mode":"minify"}: code

```
function f(){}/re/g.test(z);let x=y/re/g.test(z);
```

## prints {"mode":"copy"}: code

```
function f()       {}
/re/g.test(z);
let x = y       
/re/g.test(z);

```

## writes TypeScript's nodes: tree

```
Program[0,69] sourceType="module"
  body[0]: FunctionDeclaration[0,21]
    id: Identifier[9,10] name="f"
    returnType: TSTypeAnnotation[12,18]
      typeAnnotation: TSVoidKeyword[14,18]
    body: BlockStatement[19,21]
  body[1]: ExpressionStatement[22,36]
    expression: CallExpression[22,35]
      callee: MemberExpression[22,32]
        object: Literal[22,27] raw="/re/g"
        property: Identifier[28,32] name="test"
      arguments: Identifier[33,34] name="z"
  body[2]: VariableDeclaration[37,68] kind="let"
    declarations: VariableDeclarator[41,67]
      id: Identifier[41,42] name="x"
      init: BinaryExpression[45,67] operator="/"
        left: BinaryExpression[45,57] operator="/"
          left: TSAsExpression[45,53]
            expression: Identifier[45,46] name="y"
            typeAnnotation: TSAnyKeyword[50,53]
          right: Identifier[55,57] name="re"
        right: CallExpression[58,67]
          callee: MemberExpression[58,64]
            object: Identifier[58,59] name="g"
            property: Identifier[60,64] name="test"
          arguments: Identifier[65,66] name="z"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
function f(): void {}
/re/g.test(z);
let x = (y as any) / re / g.test(z);
```

## prints {"typescript":true,"mode":"minify"}: code

```
function f():void{}/re/g.test(z);let x=(y as any)/re/g.test(z);
```
