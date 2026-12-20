## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,18] name[19,22] ([22,23] )[23,24] {[25,26] }[26,27] name[30,36] {[37,38] string[43,55|44,54]="use strict" ;[55,56] comment[57,92|59,92|57,59]// this[97,101] .[101,102] name[102,105] =[106,107] this[108,112] .[112,113] name[113,116] ;[116,117] }[120,121] }[122,123] end=124
```

## parses: tree

```
Program[0,124] sourceType="module"
  body: ClassDeclaration[0,123]
    id: Identifier[6,7] name="C"
    body: ClassBody[8,123]
      body[0]: MethodDefinition[12,27] static kind="method"
        key: Identifier[19,22] name="foo"
        value: FunctionExpression[22,27]
          body: BlockStatement[25,27]
      body[1]: StaticBlock[30,121]
        body[0]: ExpressionStatement[43,56]
          expression: Literal[43,55] value="use strict" raw="\"use strict\""
        body[1]: ExpressionStatement[97,117]
          expression: AssignmentExpression[97,116] operator="="
            left: MemberExpression[97,105]
              object: ThisExpression[97,101]
              property: Identifier[102,105] name="bar"
            right: MemberExpression[108,116]
              object: ThisExpression[108,112]
              property: Identifier[113,116] name="foo"
```

## prints {"mode":"beautify"}: code

```
class C {
  static foo() {}
  static {
    "use strict";
    this.bar = this.foo;
  }
}
```

## prints {"mode":"minify"}: code

```
class C{static foo(){}static{"use strict";this.bar=this.foo}}
```

## prints {"mode":"copy"}: code

```
class C {
  static foo() {}
  static {
    "use strict"; // will not be parsed as directives
    this.bar = this.foo;
  }
}

```
