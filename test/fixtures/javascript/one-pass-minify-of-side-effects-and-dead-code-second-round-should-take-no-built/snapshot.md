## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] name[6,16] ;[16,17] name[17,18] .[18,19] name[19,25] =[25,26] class[26,31] {[31,32] name[32,43] ([43,44] name[44,45] )[45,46] {[46,47] this[47,51] .[51,52] name[52,53] =[53,54] name[54,55] }[55,56] }[56,57] ;[57,58] name[58,65] .[65,66] name[66,69] ([69,70] new[70,73] name[74,80] ([80,81] string[81,84|82,83]="a" +/-[84,85] name[85,86] .[86,87] name[87,88] )[88,89] .[89,90] name[90,91] )[91,92] end=92
```

## parses: tree

```
Program[0,92] sourceType="module"
  body[0]: VariableDeclaration[0,17] kind="var"
    declarations: VariableDeclarator[4,16]
      id: Identifier[4,5] name="g"
      init: Identifier[6,16] name="globalThis"
  body[1]: ExpressionStatement[17,58]
    expression: AssignmentExpression[17,57] operator="="
      left: MemberExpression[17,25]
        object: Identifier[17,18] name="g"
        property: Identifier[19,25] name="RegExp"
      right: ClassExpression[26,57]
        body: ClassBody[31,57]
          body: MethodDefinition[32,56] kind="constructor"
            key: Identifier[32,43] name="constructor"
            value: FunctionExpression[43,56]
              params: Identifier[44,45] name="p"
              body: BlockStatement[46,56]
                body: ExpressionStatement[47,55]
                  expression: AssignmentExpression[47,55] operator="="
                    left: MemberExpression[47,53]
                      object: ThisExpression[47,51]
                      property: Identifier[52,53] name="p"
                    right: Identifier[54,55] name="p"
  body[2]: ExpressionStatement[58,92]
    expression: CallExpression[58,92]
      callee: MemberExpression[58,69]
        object: Identifier[58,65] name="console"
        property: Identifier[66,69] name="log"
      arguments: MemberExpression[70,91]
        object: NewExpression[70,89]
          callee: Identifier[74,80] name="RegExp"
          arguments: BinaryExpression[81,88] operator="+"
            left: Literal[81,84] value="a" raw="\"a\""
            right: MemberExpression[85,88]
              object: Identifier[85,86] name="g"
              property: Identifier[87,88] name="x"
        property: Identifier[90,91] name="p"
```

## prints {"mode":"beautify"}: code

```
var g = globalThis;
g.RegExp =
  class {
    constructor(p) {
      this.p = p;
    }
  };
console.log(new RegExp("a" + g.x).p);
```

## prints {"mode":"minify"}: code

```
var g=globalThis;g.RegExp=class{constructor(p){this.p=p}};console.log(new RegExp("a"+g.x).p);
```

## prints {"mode":"minify","compress":{"pristineGlobals":false},"mangle":false}: code

```
var g=globalThis;g.RegExp=class{constructor(p){this.p=p}},console.log(new RegExp("a"+g.x).p);
```

## prints {"mode":"copy"}: code

```
var g=globalThis;g.RegExp=class{constructor(p){this.p=p}};console.log(new RegExp("a"+g.x).p)
```
