## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] name[14,20] privateId[21,23|22,23]="m" =[24,25] function[26,34] ([34,35] )[35,36] {[37,38] }[38,39] ;[39,40] name[44,50] name[51,55] ([55,56] )[56,57] {[58,59] return[64,70] name[71,74] ?.[74,76] privateId[76,78|77,78]="m" ([78,79] )[79,80] ;[80,81] }[84,85] }[86,87] end=88
```

## parses: tree

```
Program[0,88] sourceType="module"
  body: ClassDeclaration[0,87]
    id: Identifier[6,9] name="Foo"
    body: ClassBody[10,87]
      body[0]: PropertyDefinition[14,40] static
        key: PrivateIdentifier[21,23] name="m"
        value: FunctionExpression[26,39]
          body: BlockStatement[37,39]
      body[1]: MethodDefinition[44,85] static kind="method"
        key: Identifier[51,55] name="test"
        value: FunctionExpression[55,85]
          body: BlockStatement[58,85]
            body: ReturnStatement[64,81]
              argument: ChainExpression[71,80]
                expression: CallExpression[71,80]
                  callee: MemberExpression[71,78] optional
                    object: Identifier[71,74] name="Foo"
                    property: PrivateIdentifier[76,78] name="m"
```

## prints {"mode":"beautify"}: code

```
class Foo {
  static #m=function () {};
  static test() {
    return Foo?.#m();
  }
}
```

## prints {"mode":"minify"}: code

```
class Foo{static#m=function(){};static test(){return Foo?.#m()}}
```

## prints {"mode":"copy"}: code

```
class Foo {
  static #m = function() {};

  static test() {
    return Foo?.#m();
  }
}

```
