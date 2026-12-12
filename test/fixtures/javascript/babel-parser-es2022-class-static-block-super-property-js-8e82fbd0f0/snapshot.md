## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,18] name[19,22] ([22,23] )[23,24] {[25,26] }[26,27] }[28,29] class[30,35] name[36,37] extends[38,45] name[46,47] {[48,49] name[52,58] {[59,60] this[65,69] .[69,70] name[70,73] =[74,75] super[76,81] .[81,82] name[82,85] ;[85,86] }[89,90] }[91,92] end=93
```

## parses: tree

```
Program[0,93] sourceType="module"
  body[0]: ClassDeclaration[0,29]
    id: Identifier[6,7] name="B"
    body: ClassBody[8,29]
      body: MethodDefinition[12,27] static kind="method"
        key: Identifier[19,22] name="foo"
        value: FunctionExpression[22,27]
          body: BlockStatement[25,27]
  body[1]: ClassDeclaration[30,92]
    id: Identifier[36,37] name="C"
    superClass: Identifier[46,47] name="B"
    body: ClassBody[48,92]
      body: StaticBlock[52,90]
        body: ExpressionStatement[65,86]
          expression: AssignmentExpression[65,85] operator="="
            left: MemberExpression[65,73]
              object: ThisExpression[65,69]
              property: Identifier[70,73] name="bar"
            right: MemberExpression[76,85]
              object: Super[76,81]
              property: Identifier[82,85] name="foo"
```

## prints {"mode":"beautify"}: code

```
class B {
  static foo() {}
}
class C extends B {
  static {
    this.bar = super.foo;
  }
}
```

## prints {"mode":"minify"}: code

```
class B{static foo(){}}class C extends B{static{this.bar=super.foo}}
```

## prints {"mode":"copy"}: code

```
class B {
  static foo() {}
}
class C extends B {
  static {
    this.bar = super.foo;
  }
}

```
