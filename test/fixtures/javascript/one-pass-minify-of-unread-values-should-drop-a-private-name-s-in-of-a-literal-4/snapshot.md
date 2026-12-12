## tokenizes: tokens

```
([0,1] class[1,6] {[6,7] privateId[7,9|8,9]="x" ;[9,10] name[10,16] {[16,17] privateId[17,19|18,19]="x" in[20,22] {[22,23] name[23,26] name[27,28] ([28,29] )[29,30] {[30,31] }[31,32] }[32,33] }[33,34] }[34,35] )[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: ExpressionStatement[0,36]
    expression: ClassExpression[1,35]
      body: ClassBody[6,35]
        body[0]: PropertyDefinition[7,10]
          key: PrivateIdentifier[7,9] name="x"
        body[1]: StaticBlock[10,34]
          body: ExpressionStatement[17,33]
            expression: BinaryExpression[17,33] operator="in"
              left: PrivateIdentifier[17,19] name="x"
              right: ObjectExpression[22,33]
                properties: Property[23,32] kind="get"
                  key: Identifier[27,28] name="a"
                  value: FunctionExpression[28,32]
                    body: BlockStatement[30,32]
```

## prints {"mode":"beautify"}: code

```
(
  class {
    #x;
    static {
      #x in { get a() {} };
    }
  }
);
```

## prints {"mode":"minify"}: code

```
(class{#x;static{#x in{get a(){}}}});
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
(class{#x;static{#x in{get a(){}}}});
```

## prints {"mode":"copy"}: code

```
(class{#x;static{#x in{get a(){}}}})
```
