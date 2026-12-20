## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] name[14,20] privateId[21,23|22,23]="x" =[24,25] num[26,27] ;[27,28] name[32,38] name[39,43] ([43,44] )[44,45] {[46,47] return[52,58] name[59,62] ?.[62,64] privateId[64,66|65,66]="x" .[66,67] name[67,74] ;[74,75] }[78,79] }[80,81] end=82
```

## parses: tree

```
Program[0,82] sourceType="module"
  body: ClassDeclaration[0,81]
    id: Identifier[6,9] name="Foo"
    body: ClassBody[10,81]
      body[0]: PropertyDefinition[14,28] static
        key: PrivateIdentifier[21,23] name="x"
        value: Literal[26,27] value=1 raw="1"
      body[1]: MethodDefinition[32,79] static kind="method"
        key: Identifier[39,43] name="test"
        value: FunctionExpression[43,79]
          body: BlockStatement[46,79]
            body: ReturnStatement[52,75]
              argument: ChainExpression[59,74]
                expression: MemberExpression[59,74]
                  object: MemberExpression[59,66] optional
                    object: Identifier[59,62] name="Foo"
                    property: PrivateIdentifier[64,66] name="x"
                  property: Identifier[67,74] name="toFixed"
```

## prints {"mode":"beautify"}: code

```
class Foo {
  static #x=1;
  static test() {
    return Foo?.#x.toFixed;
  }
}
```

## prints {"mode":"minify"}: code

```
class Foo{static#x=1;static test(){return Foo?.#x.toFixed}}
```

## prints {"mode":"copy"}: code

```
class Foo {
  static #x = 1;

  static test() {
    return Foo?.#x.toFixed;
  }
}

```
