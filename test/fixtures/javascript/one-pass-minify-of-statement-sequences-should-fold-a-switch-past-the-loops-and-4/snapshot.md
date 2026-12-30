## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] if[16,18] ([18,19] name[19,20] )[20,21] return[21,27] ;[27,28] switch[28,34] ([34,35] num[35,36] )[36,37] {[37,38] case[38,42] num[43,44] :[44,45] name[45,46] .[46,47] name[47,51] ([51,52] num[52,53] )[53,54] ;[54,55] name[55,56] .[56,57] name[57,61] ([61,62] num[62,63] )[63,64] }[64,65] }[65,66] end=66
```

## parses: tree

```
Program[0,66] sourceType="module"
  body: FunctionDeclaration[0,66]
    id: Identifier[9,10] name="s"
    params[0]: Identifier[11,12] name="e"
    params[1]: Identifier[13,14] name="t"
    body: BlockStatement[15,66]
      body[0]: IfStatement[16,28]
        test: Identifier[19,20] name="t"
        consequent: ReturnStatement[21,28]
      body[1]: SwitchStatement[28,65]
        discriminant: Literal[35,36] value=1 raw="1"
        cases: SwitchCase[38,64]
          test: Literal[43,44] value=1 raw="1"
          consequent[0]: ExpressionStatement[45,55]
            expression: CallExpression[45,54]
              callee: MemberExpression[45,51]
                object: Identifier[45,46] name="e"
                property: Identifier[47,51] name="push"
              arguments: Literal[52,53] value=1 raw="1"
          consequent[1]: ExpressionStatement[55,64]
            expression: CallExpression[55,64]
              callee: MemberExpression[55,61]
                object: Identifier[55,56] name="e"
                property: Identifier[57,61] name="push"
              arguments: Literal[62,63] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function s(e, t) {
  if (t) return;
  switch (1) {
    case 1:
      e.push(1);
      e.push(2);
  }
}
```

## prints {"mode":"minify"}: code

```
function s(e,t){if(t)return;switch(1){case 1:e.push(1);e.push(2)}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function s(e,s){s||(e.push(1),e.push(2))}
```

## prints {"mode":"copy"}: code

```
function s(e,t){if(t)return;switch(1){case 1:e.push(1);e.push(2)}}
```
