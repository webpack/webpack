## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,15] ,[15,16] name[17,22] )[22,23] {[24,25] if[38,40] ([41,42] name[42,43] )[43,44] return[45,51] {[52,53] name[54,58] }[59,60] ;[60,61] if[74,76] ([77,78] name[78,79] )[79,80] return[81,87] {[88,89] name[90,95] }[96,97] ;[97,98] }[107,108] end=109
```

## parses: tree

```
Program[0,109] sourceType="module"
  body: FunctionDeclaration[0,108]
    id: Identifier[9,10] name="_"
    params[0]: Identifier[11,15] name="body"
    params[1]: Identifier[17,22] name="other"
    body: BlockStatement[24,108]
      body[0]: IfStatement[38,61]
        test: Identifier[42,43] name="a"
        consequent: ReturnStatement[45,61]
          argument: ObjectExpression[52,60]
            properties: Property[54,58] shorthand kind="init"
              key: Identifier[54,58] name="body"
              value: Identifier[54,58] name="body"
      body[1]: IfStatement[74,98]
        test: Identifier[78,79] name="b"
        consequent: ReturnStatement[81,98]
          argument: ObjectExpression[88,97]
            properties: Property[90,95] shorthand kind="init"
              key: Identifier[90,95] name="other"
              value: Identifier[90,95] name="other"
```

## prints {"mode":"beautify"}: code

```
function _(body, other) {
  if (a) return { body: body };
  if (b) return { other: other };
}
```

## prints {"mode":"minify"}: code

```
function _(body,other){if(a)return{body:body};if(b)return{other:other}}
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020,"mode":"minify"}: code

```
function _(r,o){if(a)return{body:r};if(b)return{other:o}}
```

## prints {"mode":"copy"}: code

```
function _(body, other) {
            if (a) return { body };
            if (b) return { other };
        }

```
