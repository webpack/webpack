## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,13] =[14,15] num[16,17] ;[17,18] name[19,22] ([22,23] )[23,24] {[25,26] }[26,27] name[28,34] name[35,38] ;[38,39] }[40,41] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: ClassDeclaration[0,41]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,41]
      body[0]: PropertyDefinition[10,18]
        key: Identifier[10,13] name="get"
        value: Literal[16,17] value=1 raw="1"
      body[1]: MethodDefinition[19,27] kind="method"
        key: Identifier[19,22] name="set"
        value: FunctionExpression[22,27]
          body: BlockStatement[25,27]
      body[2]: PropertyDefinition[28,39] static
        key: Identifier[35,38] name="get"
```

## prints {"mode":"beautify"}: code

```
class A {
  get=1;
  set() {}
  static get;
}
```

## prints {"mode":"minify"}: code

```
class A{get=1;set(){}static get}
```

## prints {"mode":"copy"}: code

```
class A { get = 1; set() {} static get; }
```
