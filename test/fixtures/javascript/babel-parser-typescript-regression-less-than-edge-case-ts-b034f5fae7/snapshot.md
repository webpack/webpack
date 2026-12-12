## tokenizes: tokens

```
for[0,3] ([4,5] name[5,8] name[9,10] =[11,12] num[13,14] ;[14,15] name[16,17] </>/<=/>=[18,19] name[20,27] ([27,28] string[28,33|29,32]="foo" )[33,34] .[34,35] name[35,38] ;[38,39] name[40,41] ++/--[41,43] )[43,44] {[45,46] name[51,52] ([52,53] name[53,54] )[54,55] ;[55,56] }[57,58] end=58
```

## parses: tree

```
Program[0,58] sourceType="module"
  body: ForStatement[0,58]
    init: VariableDeclaration[5,14] kind="let"
      declarations: VariableDeclarator[9,14]
        id: Identifier[9,10] name="i"
        init: Literal[13,14] value=0 raw="0"
    test: BinaryExpression[16,38] operator="<"
      left: Identifier[16,17] name="i"
      right: MemberExpression[20,38]
        object: CallExpression[20,34]
          callee: Identifier[20,27] name="require"
          arguments: Literal[28,33] value="foo" raw="'foo'"
        property: Identifier[35,38] name="bar"
    update: UpdateExpression[40,43] operator="++"
      argument: Identifier[40,41] name="i"
    body: BlockStatement[45,58]
      body: ExpressionStatement[51,56]
        expression: CallExpression[51,55]
          callee: Identifier[51,52] name="x"
          arguments: Identifier[53,54] name="i"
```

## prints {"mode":"beautify"}: code

```
for (let i = 0; i < require("foo").bar; i++) {
  x(i);
}
```

## prints {"mode":"minify"}: code

```
for(let i=0;i<require("foo").bar;i++){x(i)}
```

## prints {"mode":"copy"}: code

```
for (let i = 0; i < require('foo').bar; i++) {
    x(i);
}
```
