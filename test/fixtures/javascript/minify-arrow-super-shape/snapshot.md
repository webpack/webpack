## tokenizes: tokens

```
class[0,5] name[6,11] extends[12,19] name[20,21] {[22,23] name[24,35] ([35,36] )[36,37] {[38,39] name[52,55] ([55,56] ([56,57] )[57,58] =>[59,61] {[62,63] super[80,85] ([85,86] )[86,87] ;[87,88] name[105,106] ([106,107] )[107,108] ?[109,110] this[111,115] .[115,116] name[116,117] =[118,119] num[120,121] :[122,123] this[124,128] .[128,129] name[129,130] =[131,132] num[133,134] ;[134,135] }[148,149] )[149,150] ;[150,151] }[160,161] }[162,163] end=164
```

## parses: tree

```
Program[0,164] sourceType="module"
  body: ClassDeclaration[0,163]
    id: Identifier[6,11] name="Outer"
    superClass: Identifier[20,21] name="P"
    body: ClassBody[22,163]
      body: MethodDefinition[24,161] kind="constructor"
        key: Identifier[24,35] name="constructor"
        value: FunctionExpression[35,161]
          body: BlockStatement[38,161]
            body: ExpressionStatement[52,151]
              expression: CallExpression[52,150]
                callee: Identifier[52,55] name="use"
                arguments: ArrowFunctionExpression[56,149]
                  body: BlockStatement[62,149]
                    body[0]: ExpressionStatement[80,88]
                      expression: CallExpression[80,87]
                        callee: Super[80,85]
                    body[1]: ExpressionStatement[105,135]
                      expression: ConditionalExpression[105,134]
                        test: CallExpression[105,108]
                          callee: Identifier[105,106] name="f"
                        consequent: AssignmentExpression[111,121] operator="="
                          left: MemberExpression[111,117]
                            object: ThisExpression[111,115]
                            property: Identifier[116,117] name="k"
                          right: Literal[120,121] value=1 raw="1"
                        alternate: AssignmentExpression[124,134] operator="="
                          left: MemberExpression[124,130]
                            object: ThisExpression[124,128]
                            property: Identifier[129,130] name="k"
                          right: Literal[133,134] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
class Outer extends P {
  constructor() {
    use(() => {
      super();
      f() ? this.k = 1 : this.k = 2;
    });
  }
}
```

## prints {"mode":"minify"}: code

```
class Outer extends P{constructor(){use(()=>{super();f()?this.k=1:this.k=2})}}
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020,"mode":"minify"}: code

```
class Outer extends P{constructor(){use(()=>{super(),this.k=f()?1:2})}}
```

## prints {"mode":"copy"}: code

```
class Outer extends P { constructor() {
            use(() => {
                super();
                f() ? this.k = 1 : this.k = 2;
            });
        } }

```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
class Outer extends P{constructor(){use(()=>{super(),this.k=f()?1:2})}}
```
