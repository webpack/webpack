## blanks: code

```
class Fields {
	static;
	a() {}
	static;
	*b() {}
	static static;
	c() {}
}

```

## writes TypeScript's nodes: tree

```
Program[0,76] sourceType="module"
  body: ClassDeclaration[0,75]
    id: Identifier[6,12] name="Fields"
    body: ClassBody[13,75]
      body[0]: PropertyDefinition[16,23] optional
        key: Identifier[16,22] name="static"
      body[1]: MethodDefinition[25,31] kind="method"
        key: Identifier[25,26] name="a"
        value: FunctionExpression[26,31]
          body: BlockStatement[29,31]
      body[2]: PropertyDefinition[33,40] optional
        key: Identifier[33,39] name="static"
      body[3]: MethodDefinition[42,49] kind="method"
        key: Identifier[43,44] name="b"
        value: FunctionExpression[44,49] generator
          body: BlockStatement[47,49]
      body[4]: PropertyDefinition[51,65] optional static
        key: Identifier[58,64] name="static"
      body[5]: MethodDefinition[67,73] kind="method"
        key: Identifier[67,68] name="c"
        value: FunctionExpression[68,73]
          body: BlockStatement[71,73]
```

## tokenizes: tokens

```
class[0,5] name[6,12] {[13,14] name[16,22] ;[22,23] name[25,26] ([26,27] )[27,28] {[29,30] }[30,31] name[33,39] ;[39,40] *[42,43] name[43,44] ([44,45] )[45,46] {[47,48] }[48,49] name[51,57] name[58,64] ;[64,65] name[67,68] ([68,69] )[69,70] {[71,72] }[72,73] }[74,75] end=76
```

## parses: tree

```
Program[0,76] sourceType="module"
  body: ClassDeclaration[0,75]
    id: Identifier[6,12] name="Fields"
    body: ClassBody[13,75]
      body[0]: PropertyDefinition[16,22]
        key: Identifier[16,22] name="static"
      body[1]: MethodDefinition[25,31] kind="method"
        key: Identifier[25,26] name="a"
        value: FunctionExpression[26,31]
          body: BlockStatement[29,31]
      body[2]: PropertyDefinition[33,39]
        key: Identifier[33,39] name="static"
      body[3]: MethodDefinition[42,49] kind="method"
        key: Identifier[43,44] name="b"
        value: FunctionExpression[44,49] generator
          body: BlockStatement[47,49]
      body[4]: PropertyDefinition[51,64] static
        key: Identifier[58,64] name="static"
      body[5]: MethodDefinition[67,73] kind="method"
        key: Identifier[67,68] name="c"
        value: FunctionExpression[68,73]
          body: BlockStatement[71,73]
```

## prints {"mode":"beautify"}: code

```
class Fields {
  static;
  a() {}
  static;
  * b() {}
  static static;
  c() {}
}
```

## prints {"mode":"minify"}: code

```
class Fields{static;a(){}static;*b(){}static static;c(){}}
```

## prints {"mode":"copy"}: code

```
class Fields {
	static;
	a() {}
	static;
	*b() {}
	static static;
	c() {}
}

```

## prints {"typescript":true,"mode":"beautify"}: code

```
class Fields {
  static?;
  a() {}
  static?;
  * b() {}
  static static?;
  c() {}
}
```

## prints {"typescript":true,"mode":"minify"}: code

```
class Fields{static?;a(){}static?;*b(){}static static?;c(){}}
```
