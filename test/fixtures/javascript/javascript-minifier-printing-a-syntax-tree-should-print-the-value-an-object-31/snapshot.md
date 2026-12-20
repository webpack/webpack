## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] [[22,23] ([23,24] {[24,25] name[25,34] :[34,35] {[35,36] name[36,37] :[37,38] num[38,39] }[39,40] }[40,41] )[41,42] .[42,43] name[43,44] ][44,45] }[45,46] end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body: FunctionDeclaration[0,46]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[13,14] name="g"
    body: BlockStatement[15,46]
      body: ReturnStatement[16,45]
        argument: ArrayExpression[22,45]
          elements: MemberExpression[23,44]
            object: ObjectExpression[24,41]
              properties: Property[25,40] kind="init"
                key: Identifier[25,34] name="__proto__"
                value: ObjectExpression[35,40]
                  properties: Property[36,39] kind="init"
                    key: Identifier[36,37] name="p"
                    value: Literal[38,39] value=1 raw="1"
            property: Identifier[43,44] name="p"
```

## prints {"mode":"beautify"}: code

```
function f(x, g) {
  return [{ __proto__: { p: 1 } }.p];
}
```

## prints {"mode":"minify"}: code

```
function f(x,g){return[{__proto__:{p:1}}.p]}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(x,g){return[{__proto__:{p:1}}.p]}
```

## prints {"mode":"copy"}: code

```
function f(x,g){return[({__proto__:{p:1}}).p]}
```
