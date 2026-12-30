## blanks: code

```
a?.b   ;
a?.b.c   ;
(a?.b)   ;
a?.b   ();

```

## writes TypeScript's nodes: tree

```
Program[0,42] sourceType="module"
  body[0]: ExpressionStatement[0,8]
    expression: TSInstantiationExpression[0,7]
      expression: ChainExpression[0,4]
        expression: MemberExpression[0,4] optional
          object: Identifier[0,1] name="a"
          property: Identifier[3,4] name="b"
      typeArguments: TSTypeParameterInstantiation[4,7]
        params: TSTypeReference[5,6]
          typeName: Identifier[5,6] name="C"
  body[1]: ExpressionStatement[9,19]
    expression: TSInstantiationExpression[9,18]
      expression: ChainExpression[9,15]
        expression: MemberExpression[9,15]
          object: MemberExpression[9,13] optional
            object: Identifier[9,10] name="a"
            property: Identifier[12,13] name="b"
          property: Identifier[14,15] name="c"
      typeArguments: TSTypeParameterInstantiation[15,18]
        params: TSTypeReference[16,17]
          typeName: Identifier[16,17] name="D"
  body[2]: ExpressionStatement[20,30]
    expression: TSInstantiationExpression[20,29]
      expression: ChainExpression[21,25]
        expression: MemberExpression[21,25] optional
          object: Identifier[21,22] name="a"
          property: Identifier[24,25] name="b"
      typeArguments: TSTypeParameterInstantiation[26,29]
        params: TSTypeReference[27,28]
          typeName: Identifier[27,28] name="C"
  body[3]: ExpressionStatement[31,41]
    expression: ChainExpression[31,40]
      expression: CallExpression[31,40]
        callee: MemberExpression[31,35] optional
          object: Identifier[31,32] name="a"
          property: Identifier[34,35] name="b"
        typeArguments: TSTypeParameterInstantiation[35,38]
          params: TSTypeReference[36,37]
            typeName: Identifier[36,37] name="C"
```

## tokenizes: tokens

```
name[0,1] ?.[1,3] name[3,4] ;[7,8] name[9,10] ?.[10,12] name[12,13] .[13,14] name[14,15] ;[18,19] ([20,21] name[21,22] ?.[22,24] name[24,25] )[25,26] ;[29,30] name[31,32] ?.[32,34] name[34,35] ([38,39] )[39,40] ;[40,41] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body[0]: ExpressionStatement[0,8]
    expression: ChainExpression[0,4]
      expression: MemberExpression[0,4] optional
        object: Identifier[0,1] name="a"
        property: Identifier[3,4] name="b"
  body[1]: ExpressionStatement[9,19]
    expression: ChainExpression[9,15]
      expression: MemberExpression[9,15]
        object: MemberExpression[9,13] optional
          object: Identifier[9,10] name="a"
          property: Identifier[12,13] name="b"
        property: Identifier[14,15] name="c"
  body[2]: ExpressionStatement[20,30]
    expression: ChainExpression[21,25]
      expression: MemberExpression[21,25] optional
        object: Identifier[21,22] name="a"
        property: Identifier[24,25] name="b"
  body[3]: ExpressionStatement[31,41]
    expression: ChainExpression[31,40]
      expression: CallExpression[31,40]
        callee: MemberExpression[31,35] optional
          object: Identifier[31,32] name="a"
          property: Identifier[34,35] name="b"
```

## prints {"mode":"beautify"}: code

```
a?.b;
a?.b.c;
a?.b;
a?.b();
```

## prints {"mode":"minify"}: code

```
a?.b;a?.b.c;a?.b;a?.b();
```

## prints {"mode":"copy"}: code

```
a?.b   ;
a?.b.c   ;
(a?.b)   ;
a?.b   ();

```

## prints {"typescript":true,"mode":"beautify"}: code

```
a?.b<C>;
a?.b.c<D>;
a?.b<C>;
a?.b<C>();
```

## prints {"typescript":true,"mode":"minify"}: code

```
a?.b<C>;a?.b.c<D>;a?.b<C>;a?.b<C>();
```
