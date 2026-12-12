## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,18] name[19,22] ([22,23] )[23,24] {[25,26] }[26,27] name[30,36] {[37,38] this[43,47] .[47,48] name[48,51] =[52,53] this[54,58] .[58,59] name[59,62] ;[62,63] }[66,67] }[68,69] end=70
```

## parses: tree

```
Program[0,70] sourceType="module"
  body: ClassDeclaration[0,69]
    id: Identifier[6,7] name="C"
    body: ClassBody[8,69]
      body[0]: MethodDefinition[12,27] static kind="method"
        key: Identifier[19,22] name="foo"
        value: FunctionExpression[22,27]
          body: BlockStatement[25,27]
      body[1]: StaticBlock[30,67]
        body: ExpressionStatement[43,63]
          expression: AssignmentExpression[43,62] operator="="
            left: MemberExpression[43,51]
              object: ThisExpression[43,47]
              property: Identifier[48,51] name="bar"
            right: MemberExpression[54,62]
              object: ThisExpression[54,58]
              property: Identifier[59,62] name="foo"
```

## prints {"mode":"beautify"}: code

```
class C {
  static foo() {}
  static {
    this.bar = this.foo;
  }
}
```

## prints {"mode":"minify"}: code

```
class C{static foo(){}static{this.bar=this.foo}}
```

## prints {"mode":"copy"}: code

```
class C {
  static foo() {}
  static {
    this.bar = this.foo;
  }
}

```
