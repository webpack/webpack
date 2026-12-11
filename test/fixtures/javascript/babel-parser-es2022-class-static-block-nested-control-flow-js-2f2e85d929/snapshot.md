## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,18] name[19,22] ([22,23] )[23,24] {[25,26] }[26,27] name[30,36] {[37,38] while[43,48] ([49,50] this[50,54] .[54,55] name[55,58] )[58,59] {[60,61] if[68,70] ([71,72] this[72,76] .[76,77] name[77,80] )[80,81] {[82,83] break[92,97] ;[97,98] }[105,106] else[107,111] {[112,113] continue[122,130] ;[130,131] }[138,139] }[144,145] class[150,155] name[156,158] {[159,160] name[167,170] ([170,171] )[171,172] {[173,174] return[183,189] ;[189,190] }[197,198] }[203,204] }[207,208] }[209,210] end=211
```

## parses: tree

```
Program[0,211] sourceType="module"
  body: ClassDeclaration[0,210]
    id: Identifier[6,7] name="C"
    body: ClassBody[8,210]
      body[0]: MethodDefinition[12,27] static kind="method"
        key: Identifier[19,22] name="foo"
        value: FunctionExpression[22,27]
          body: BlockStatement[25,27]
      body[1]: StaticBlock[30,208]
        body[0]: WhileStatement[43,145]
          test: MemberExpression[50,58]
            object: ThisExpression[50,54]
            property: Identifier[55,58] name="foo"
          body: BlockStatement[60,145]
            body: IfStatement[68,139]
              test: MemberExpression[72,80]
                object: ThisExpression[72,76]
                property: Identifier[77,80] name="foo"
              consequent: BlockStatement[82,106]
                body: BreakStatement[92,98]
              alternate: BlockStatement[112,139]
                body: ContinueStatement[122,131]
        body[1]: ClassDeclaration[150,204]
          id: Identifier[156,158] name="C2"
          body: ClassBody[159,204]
            body: MethodDefinition[167,198] kind="method"
              key: Identifier[167,170] name="bar"
              value: FunctionExpression[170,198]
                body: BlockStatement[173,198]
                  body: ReturnStatement[183,190]
```

## prints {"mode":"beautify"}: code

```
class C {
  static foo() {}
  static {
    while (this.foo) {
      if (this.foo) {
        break;
      } else {
        continue;
      }
    }
    class C2 {
      bar() {
        return;
      }
    }
  }
}
```

## prints {"mode":"minify"}: code

```
class C{static foo(){}static{while(this.foo){if(this.foo){break}else{continue}}class C2{bar(){return}}}}
```

## prints {"mode":"copy"}: code

```
class C {
  static foo() {}
  static {
    while (this.foo) {
      if (this.foo) {
        break;
      } else {
        continue;
      }
    }
    class C2 {
      bar() {
        return;
      }
    }
  }
}

```
