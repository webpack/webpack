## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] [[22,23] ([23,24] {[24,25] [[25,26] string[26,37|27,36]="__proto__" ][37,38] :[38,39] num[39,40] }[40,41] )[41,42] .[42,43] name[43,52] ][52,53] }[53,54] end=54
```

## parses: tree

```
Program[0,54] sourceType="module"
  body: FunctionDeclaration[0,54]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[13,14] name="g"
    body: BlockStatement[15,54]
      body: ReturnStatement[16,53]
        argument: ArrayExpression[22,53]
          elements: MemberExpression[23,52]
            object: ObjectExpression[24,41]
              properties: Property[25,40] computed kind="init"
                key: Literal[26,37] value="__proto__" raw="\"__proto__\""
                value: Literal[39,40] value=5 raw="5"
            property: Identifier[43,52] name="__proto__"
```

## prints {"mode":"beautify"}: code

```
function f(x, g) {
  return [{ ["__proto__"]: 5 }.__proto__];
}
```

## prints {"mode":"minify"}: code

```
function f(x,g){return[{["__proto__"]:5}.__proto__]}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(x,g){return[5]}
```

## prints {"mode":"copy"}: code

```
function f(x,g){return[({["__proto__"]:5}).__proto__]}
```
