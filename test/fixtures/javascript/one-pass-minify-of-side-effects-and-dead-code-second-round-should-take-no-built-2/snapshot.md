## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] string[6,13|7,12]="Error" ;[13,14] name[14,24] [[24,25] name[25,26] ][26,27] =[27,28] class[28,33] {[33,34] name[34,45] ([45,46] name[46,47] )[47,48] {[48,49] this[49,53] .[53,54] name[54,55] =[55,56] name[56,57] }[57,58] }[58,59] ;[59,60] name[60,67] .[67,68] name[68,71] ([71,72] new[72,75] name[76,81] ([81,82] string[82,85|83,84]="e" )[85,86] .[86,87] name[87,88] )[88,89] end=89
```

## parses: tree

```
Program[0,89] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,5] name="k"
      init: Literal[6,13] value="Error" raw="\"Error\""
  body[1]: ExpressionStatement[14,60]
    expression: AssignmentExpression[14,59] operator="="
      left: MemberExpression[14,27] computed
        object: Identifier[14,24] name="globalThis"
        property: Identifier[25,26] name="k"
      right: ClassExpression[28,59]
        body: ClassBody[33,59]
          body: MethodDefinition[34,58] kind="constructor"
            key: Identifier[34,45] name="constructor"
            value: FunctionExpression[45,58]
              params: Identifier[46,47] name="p"
              body: BlockStatement[48,58]
                body: ExpressionStatement[49,57]
                  expression: AssignmentExpression[49,57] operator="="
                    left: MemberExpression[49,55]
                      object: ThisExpression[49,53]
                      property: Identifier[54,55] name="p"
                    right: Identifier[56,57] name="p"
  body[2]: ExpressionStatement[60,89]
    expression: CallExpression[60,89]
      callee: MemberExpression[60,71]
        object: Identifier[60,67] name="console"
        property: Identifier[68,71] name="log"
      arguments: MemberExpression[72,88]
        object: NewExpression[72,86]
          callee: Identifier[76,81] name="Error"
          arguments: Literal[82,85] value="e" raw="\"e\""
        property: Identifier[87,88] name="p"
```

## prints {"mode":"beautify"}: code

```
var k = "Error";
globalThis[k] =
  class {
    constructor(p) {
      this.p = p;
    }
  };
console.log(new Error("e").p);
```

## prints {"mode":"minify"}: code

```
var k="Error";globalThis[k]=class{constructor(p){this.p=p}};console.log(new Error("e").p);
```

## prints {"mode":"minify","compress":{"pristineGlobals":false},"mangle":false}: code

```
var k="Error";globalThis[k]=class{constructor(p){this.p=p}},console.log(new Error("e").p);
```

## prints {"mode":"copy"}: code

```
var k="Error";globalThis[k]=class{constructor(p){this.p=p}};console.log(new Error("e").p)
```
