## tokenizes: tokens

```
name[0,1] =[2,3] class[4,9] {[10,11] name[12,18] privateId[19,21|20,21]="a" ;[21,22] name[23,29] name[30,31] ([31,32] )[32,33] {[34,35] return[36,42] this[43,47] .[47,48] privateId[48,50|49,50]="a" }[51,52] }[53,54] end=54
```

## parses: tree

```
Program[0,54] sourceType="module"
  body: ExpressionStatement[0,54]
    expression: AssignmentExpression[0,54] operator="="
      left: Identifier[0,1] name="x"
      right: ClassExpression[4,54]
        body: ClassBody[10,54]
          body[0]: PropertyDefinition[12,22] static
            key: PrivateIdentifier[19,21] name="a"
          body[1]: MethodDefinition[23,52] static kind="method"
            key: Identifier[30,31] name="m"
            value: FunctionExpression[31,52]
              body: BlockStatement[34,52]
                body: ReturnStatement[36,50]
                  argument: MemberExpression[43,50]
                    object: ThisExpression[43,47]
                    property: PrivateIdentifier[48,50] name="a"
```

## prints {"mode":"beautify"}: code

```
x =
  class {
    static #a;
    static m() {
      return this.#a;
    }
  };
```

## prints {"mode":"minify"}: code

```
x=class{static#a;static m(){return this.#a}};
```

## prints {"mode":"copy"}: code

```
x = class { static #a; static m() { return this.#a } }
```
