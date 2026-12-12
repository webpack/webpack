## tokenizes: tokens

```
class[0,5] name[6,7] extends[8,15] name[16,17] {[18,19] name[20,31] ([31,32] )[32,33] {[34,35] super[36,41] ([41,42] )[42,43] ;[43,44] }[45,46] name[47,53] privateId[54,56|55,56]="p" =[57,58] num[59,60] ;[60,61] name[62,65] name[66,67] ([67,68] )[68,69] {[70,71] return[72,78] name[79,80] .[80,81] privateId[81,83|82,83]="p" ;[83,84] }[85,86] name[87,93] {[94,95] }[95,96] }[97,98] end=98
```

## parses: tree

```
Program[0,98] sourceType="module"
  body: ClassDeclaration[0,98]
    id: Identifier[6,7] name="A"
    superClass: Identifier[16,17] name="B"
    body: ClassBody[18,98]
      body[0]: MethodDefinition[20,46] kind="constructor"
        key: Identifier[20,31] name="constructor"
        value: FunctionExpression[31,46]
          body: BlockStatement[34,46]
            body: ExpressionStatement[36,44]
              expression: CallExpression[36,43]
                callee: Super[36,41]
      body[1]: PropertyDefinition[47,61] static
        key: PrivateIdentifier[54,56] name="p"
        value: Literal[59,60] value=1 raw="1"
      body[2]: MethodDefinition[62,86] kind="get"
        key: Identifier[66,67] name="g"
        value: FunctionExpression[67,86]
          body: BlockStatement[70,86]
            body: ReturnStatement[72,84]
              argument: MemberExpression[79,83]
                object: Identifier[79,80] name="A"
                property: PrivateIdentifier[81,83] name="p"
      body[3]: StaticBlock[87,96]
```

## prints {"mode":"beautify"}: code

```
class A extends B {
  constructor() {
    super();
  }
  static #p=1;
  get g() {
    return A.#p;
  }
  static {}
}
```

## prints {"mode":"minify"}: code

```
class A extends B{constructor(){super()}static#p=1;get g(){return A.#p}static{}}
```

## prints {"mode":"copy"}: code

```
class A extends B { constructor() { super(); } static #p = 1; get g() { return A.#p; } static {} }
```
