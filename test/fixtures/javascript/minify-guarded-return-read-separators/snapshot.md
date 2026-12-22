## tokenizes: tokens

```
export[0,6] function[7,15] name[16,19] ([19,20] name[20,24] )[24,25] {[26,27] name[32,35] name[36,44] =[45,46] num[47,48] ;[48,49] if[54,56] ([57,58] name[58,62] )[62,63] {[64,65] name[74,82] =[83,84] num[85,86] ;[86,87] }[92,93] return[98,104] [[105,106] name[106,114] ,[114,115] name[116,119] ([119,120] name[120,124] )[124,125] ][125,126] ;[126,127] }[128,129] function[131,139] name[140,143] ([143,144] name[144,148] )[148,149] {[150,151] name[156,159] name[160,168] =[169,170] num[171,172] ;[172,173] if[178,180] ([181,182] name[182,186] )[186,187] {[188,189] name[198,206] =[207,208] num[209,210] ;[210,211] }[216,217] return[222,228] name[229,237] ;[237,238] }[239,240] end=241
```

## parses: tree

```
Program[0,241] sourceType="module"
  body[0]: ExportNamedDeclaration[0,129]
    declaration: FunctionDeclaration[7,129]
      id: Identifier[16,19] name="foo"
      params: Identifier[20,24] name="cond"
      body: BlockStatement[26,129]
        body[0]: VariableDeclaration[32,49] kind="let"
          declarations: VariableDeclarator[36,48]
            id: Identifier[36,44] name="reserved"
            init: Literal[47,48] value=1 raw="1"
        body[1]: IfStatement[54,93]
          test: Identifier[58,62] name="cond"
          consequent: BlockStatement[64,93]
            body: ExpressionStatement[74,87]
              expression: AssignmentExpression[74,86] operator="="
                left: Identifier[74,82] name="reserved"
                right: Literal[85,86] value=2 raw="2"
        body[2]: ReturnStatement[98,127]
          argument: ArrayExpression[105,126]
            elements[0]: Identifier[106,114] name="reserved"
            elements[1]: CallExpression[116,125]
              callee: Identifier[116,119] name="bar"
              arguments: Identifier[120,124] name="cond"
  body[1]: FunctionDeclaration[131,240]
    id: Identifier[140,143] name="bar"
    params: Identifier[144,148] name="cond"
    body: BlockStatement[150,240]
      body[0]: VariableDeclaration[156,173] kind="let"
        declarations: VariableDeclarator[160,172]
          id: Identifier[160,168] name="reserved"
          init: Literal[171,172] value=1 raw="1"
      body[1]: IfStatement[178,217]
        test: Identifier[182,186] name="cond"
        consequent: BlockStatement[188,217]
          body: ExpressionStatement[198,211]
            expression: AssignmentExpression[198,210] operator="="
              left: Identifier[198,206] name="reserved"
              right: Literal[209,210] value=2 raw="2"
      body[2]: ReturnStatement[222,238]
        argument: Identifier[229,237] name="reserved"
```

## prints {"mode":"beautify"}: code

```
export function foo(cond) {
  let reserved = 1;
  if (cond) {
    reserved = 2;
  }
  return [reserved, bar(cond)];
}

function bar(cond) {
  let reserved = 1;
  if (cond) {
    reserved = 2;
  }
  return reserved;
}
```

## prints {"mode":"minify"}: code

```
export function foo(cond){let reserved=1;if(cond){reserved=2}return[reserved,bar(cond)]}function bar(cond){let reserved=1;if(cond){reserved=2}return reserved}
```

## prints {"mode":"minify","compress":{"defaults":true,"toplevel":true,"passes":10},"mangle":{"reserved":["reserved"]}}: code

```
export function foo(e){let reserved=1;if(e)reserved=2;return[reserved,function(e){let reserved=1;if(e)reserved=2;return reserved}(e)]}
```

## prints {"mode":"copy"}: code

```
export function foo(cond) {
    let reserved = 1;
    if (cond) {
        reserved = 2;
    }
    return [reserved, bar(cond)];
}

function bar(cond) {
    let reserved = 1;
    if (cond) {
        reserved = 2;
    }
    return reserved;
}

```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"reserved":["reserved"]}}: code

```
export function foo(e){let reserved=1;if(e)reserved=2;return[reserved,function(e){let reserved=1;if(e)reserved=2;return reserved}(e)]}
```
