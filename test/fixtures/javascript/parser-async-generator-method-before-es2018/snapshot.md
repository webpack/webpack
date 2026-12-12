## tokenizes: tokens

```
comment[0,74|2,74|0,2]// name[75,80] function[81,89] name[90,91] ([91,92] )[92,93] {[94,95] }[95,96] class[97,102] name[103,104] {[105,106] *[107,108] name[108,109] ([109,110] )[110,111] {[112,113] }[113,114] name[115,120] name[121,122] ([122,123] )[123,124] {[125,126] }[126,127] name[128,133] *[134,135] name[135,136] ([136,137] )[137,138] {[139,140] }[140,141] }[142,143] end=144
```

## parses: tree

```
Program[0,144] sourceType="module"
  body[0]: FunctionDeclaration[75,96] async
    id: Identifier[90,91] name="f"
    body: BlockStatement[94,96]
  body[1]: ClassDeclaration[97,143]
    id: Identifier[103,104] name="A"
    body: ClassBody[105,143]
      body[0]: MethodDefinition[107,114] kind="method"
        key: Identifier[108,109] name="o"
        value: FunctionExpression[109,114] generator
          body: BlockStatement[112,114]
      body[1]: MethodDefinition[115,127] kind="method"
        key: Identifier[121,122] name="n"
        value: FunctionExpression[122,127] async
          body: BlockStatement[125,127]
      body[2]: MethodDefinition[128,141] kind="method"
        key: Identifier[135,136] name="m"
        value: FunctionExpression[136,141] generator async
          body: BlockStatement[139,141]
```

## prints {"mode":"beautify"}: code

```
async function f() {}
class A {
  * o() {}
  async n() {}
  async* m() {}
}
```

## prints {"mode":"minify"}: code

```
async function f(){}class A{*o(){}async n(){}async*m(){}}
```

## parses {"options":{"ecmaVersion":8}}: tree

```
undefined
```

## parses {"options":{"ecmaVersion":8}}: errors

```
error[134,135]:unexpected-token
```

## prints {"mode":"copy"}: code

```
// Before ES2018 a function or method is a generator or async, never both.
async function f() {}
class A { *o() {} async n() {} async *m() {} }

```
