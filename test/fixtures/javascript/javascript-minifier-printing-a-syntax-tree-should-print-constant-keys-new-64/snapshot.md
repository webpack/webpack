## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([17,18] name[18,19] )[19,20] {[20,21] var[21,24] name[25,26] ;[26,27] name[27,28] .[28,29] name[29,30] ([30,31] )[31,32] ;[32,33] name[33,34] =[34,35] name[35,36] .[36,37] name[37,41] ;[41,42] name[42,43] ([43,44] )[44,45] }[45,46] export[46,52] class[53,58] name[59,60] extends[61,68] name[69,70] {[70,71] privateId[71,73|72,73]="x" ;[73,74] privateId[74,76|75,76]="m" ([76,77] )[77,78] {[78,79] }[79,80] }[80,81] end=81
```

## parses: tree

```
Program[0,81] sourceType="module"
  body[0]: ExportNamedDeclaration[0,46]
    declaration: FunctionDeclaration[7,46]
      id: Identifier[16,17] name="f"
      params: Identifier[18,19] name="o"
      body: BlockStatement[20,46]
        body[0]: VariableDeclaration[21,27] kind="var"
          declarations: VariableDeclarator[25,26]
            id: Identifier[25,26] name="e"
        body[1]: ExpressionStatement[27,33]
          expression: CallExpression[27,32]
            callee: MemberExpression[27,30]
              object: Identifier[27,28] name="o"
              property: Identifier[29,30] name="a"
        body[2]: ExpressionStatement[33,42]
          expression: AssignmentExpression[33,41] operator="="
            left: Identifier[33,34] name="e"
            right: MemberExpression[35,41]
              object: Identifier[35,36] name="o"
              property: Identifier[37,41] name="test"
        body[3]: ExpressionStatement[42,45]
          expression: CallExpression[42,45]
            callee: Identifier[42,43] name="e"
  body[1]: ExportNamedDeclaration[46,81]
    declaration: ClassDeclaration[53,81]
      id: Identifier[59,60] name="C"
      superClass: Identifier[69,70] name="B"
      body: ClassBody[70,81]
        body[0]: PropertyDefinition[71,74]
          key: PrivateIdentifier[71,73] name="x"
        body[1]: MethodDefinition[74,80] kind="method"
          key: PrivateIdentifier[74,76] name="m"
          value: FunctionExpression[76,80]
            body: BlockStatement[78,80]
```

## prints {"mode":"beautify"}: code

```
export function f(o) {
  var e;
  o.a();
  e = o.test;
  e();
}
export class C extends B {
  #x;
  #m() {}
}
```

## prints {"mode":"minify"}: code

```
export function f(o){var e;o.a();e=o.test;e()}export class C extends B{#x;#m(){}}
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":true}: code

```
export function f(e){e.a(),(0,e.test)()}export class C extends B{#e;#o(){}}
```

## prints {"mode":"copy"}: code

```
export function f(o){var e;o.a();e=o.test;e()}export class C extends B{#x;#m(){}}
```
