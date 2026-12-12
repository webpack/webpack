## tokenizes: tokens

```
class[0,5] name[6,7] extends[8,15] name[16,17] {[18,19] privateId[24,26|25,26]="a" ([26,27] )[27,28] {[29,30] super[39,44] .[44,45] name[45,46] ([46,47] )[47,48] ;[48,49] }[54,55] }[56,57] end=58
```

## parses: tree

```
Program[0,58] sourceType="module"
  body: ClassDeclaration[0,57]
    id: Identifier[6,7] name="A"
    superClass: Identifier[16,17] name="B"
    body: ClassBody[18,57]
      body: MethodDefinition[24,55] kind="method"
        key: PrivateIdentifier[24,26] name="a"
        value: FunctionExpression[26,55]
          body: BlockStatement[29,55]
            body: ExpressionStatement[39,49]
              expression: CallExpression[39,48]
                callee: MemberExpression[39,46]
                  object: Super[39,44]
                  property: Identifier[45,46] name="x"
```

## prints {"mode":"beautify"}: code

```
class A extends B {
  #a() {
    super.x();
  }
}
```

## prints {"mode":"minify"}: code

```
class A extends B{#a(){super.x()}}
```

## prints {"mode":"copy"}: code

```
class A extends B {
    #a() {
        super.x();
    }
}

```
