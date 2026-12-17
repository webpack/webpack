## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] [[10,11] string[11,18|12,17]="zKept" ][18,19] ([19,20] )[20,21] {[22,23] return[24,30] num[31,32] ;[32,33] }[34,35] name[36,44] ([44,45] )[45,46] {[47,48] return[49,55] num[56,57] ;[57,58] }[59,60] }[61,62] var[63,66] name[67,68] =[69,70] new[71,74] name[75,76] ([76,77] )[77,78] ;[78,79] name[80,87] .[87,88] name[88,91] ([91,92] name[92,93] .[93,94] name[94,99] ([99,100] )[100,101] ,[101,102] name[103,104] .[104,105] name[105,113] ([113,114] )[114,115] )[115,116] ;[116,117] end=117
```

## parses: tree

```
Program[0,117] sourceType="module"
  body[0]: ClassDeclaration[0,62]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,62]
      body[0]: MethodDefinition[10,35] computed kind="method"
        key: Literal[11,18] value="zKept" raw="\"zKept\""
        value: FunctionExpression[19,35]
          body: BlockStatement[22,35]
            body: ReturnStatement[24,33]
              argument: Literal[31,32] value=1 raw="1"
      body[1]: MethodDefinition[36,60] kind="method"
        key: Identifier[36,44] name="zRenamed"
        value: FunctionExpression[44,60]
          body: BlockStatement[47,60]
            body: ReturnStatement[49,58]
              argument: Literal[56,57] value=2 raw="2"
  body[1]: VariableDeclaration[63,79] kind="var"
    declarations: VariableDeclarator[67,78]
      id: Identifier[67,68] name="a"
      init: NewExpression[71,78]
        callee: Identifier[75,76] name="A"
  body[2]: ExpressionStatement[80,117]
    expression: CallExpression[80,116]
      callee: MemberExpression[80,91]
        object: Identifier[80,87] name="console"
        property: Identifier[88,91] name="log"
      arguments[0]: CallExpression[92,101]
        callee: MemberExpression[92,99]
          object: Identifier[92,93] name="a"
          property: Identifier[94,99] name="zKept"
      arguments[1]: CallExpression[103,115]
        callee: MemberExpression[103,113]
          object: Identifier[103,104] name="a"
          property: Identifier[105,113] name="zRenamed"
```

## prints {"mode":"beautify"}: code

```
class A {
  ["zKept"]() {
    return 1;
  }
  zRenamed() {
    return 2;
  }
}
var a = new A();
console.log(a.zKept(), a.zRenamed());
```

## prints {"mode":"minify"}: code

```
class A{["zKept"](){return 1}zRenamed(){return 2}}var a=new A;console.log(a.zKept(),a.zRenamed());
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"keep_quoted":true}}}: code

```
class A{["zKept"](){return 1}o(){return 2}}var a=new A;console.log(a.zKept(),a.o());
```

## prints {"mode":"copy"}: code

```
class A { ["zKept"]() { return 1; } zRenamed() { return 2; } } var a = new A(); console.log(a.zKept(), a.zRenamed());
```
