## tokenizes: tokens

```
class[0,5] name[6,7] extends[8,15] name[16,17] {[18,19] name[20,26] privateId[27,29|28,29]="x" =[30,31] num[32,33] ;[33,34] name[35,38] name[39,40] ([40,41] )[41,42] {[43,44] return[45,51] super[52,57] .[57,58] name[58,59] }[60,61] name[62,68] {[69,70] var[71,74] name[75,76] }[77,78] }[79,80] end=80
```

## parses: tree

```
Program[0,80] sourceType="module"
  body: ClassDeclaration[0,80]
    id: Identifier[6,7] name="A"
    superClass: Identifier[16,17] name="B"
    body: ClassBody[18,80]
      body[0]: PropertyDefinition[20,34] static
        key: PrivateIdentifier[27,29] name="x"
        value: Literal[32,33] value=1 raw="1"
      body[1]: MethodDefinition[35,61] kind="get"
        key: Identifier[39,40] name="y"
        value: FunctionExpression[40,61]
          body: BlockStatement[43,61]
            body: ReturnStatement[45,59]
              argument: MemberExpression[52,59]
                object: Super[52,57]
                property: Identifier[58,59] name="y"
      body[2]: StaticBlock[62,78]
        body: VariableDeclaration[71,76] kind="var"
          declarations: VariableDeclarator[75,76]
            id: Identifier[75,76] name="z"
```

## prints {"mode":"beautify"}: code

```
class A extends B {
  static #x=1;
  get y() {
    return super.y;
  }
  static {
    var z;
  }
}
```

## prints {"mode":"minify"}: code

```
class A extends B{static#x=1;get y(){return super.y}static{var z}}
```

## prints {"mode":"copy"}: code

```
class A extends B { static #x = 1; get y() { return super.y } static { var z } }
```
