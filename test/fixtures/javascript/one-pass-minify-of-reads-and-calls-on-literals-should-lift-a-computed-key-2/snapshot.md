## tokenizes: tokens

```
const[0,5] name[6,10] =[10,11] string[11,17|12,16]="_foo" ,[17,18] name[18,19] =[19,20] string[20,25|21,24]="FOO" ;[25,26] name[26,33] .[33,34] name[34,37] ([37,38] {[38,39] [[39,40] name[40,44] ][44,45] :[45,46] num[46,47] ,[47,48] [[48,49] name[49,50] ][50,51] :[51,52] num[52,53] }[53,54] )[54,55] end=55
```

## parses: tree

```
Program[0,55] sourceType="module"
  body[0]: VariableDeclaration[0,26] kind="const"
    declarations[0]: VariableDeclarator[6,17]
      id: Identifier[6,10] name="prop"
      init: Literal[11,17] value="_foo" raw="\"_foo\""
    declarations[1]: VariableDeclarator[18,25]
      id: Identifier[18,19] name="x"
      init: Literal[20,25] value="FOO" raw="\"FOO\""
  body[1]: ExpressionStatement[26,55]
    expression: CallExpression[26,55]
      callee: MemberExpression[26,37]
        object: Identifier[26,33] name="console"
        property: Identifier[34,37] name="log"
      arguments: ObjectExpression[38,54]
        properties[0]: Property[39,47] computed kind="init"
          key: Identifier[40,44] name="prop"
          value: Literal[46,47] value=1 raw="1"
        properties[1]: Property[48,53] computed kind="init"
          key: Identifier[49,50] name="x"
          value: Literal[52,53] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
const prop = "_foo", x = "FOO";
console.log({ [prop]: 1, [x]: 2 });
```

## prints {"mode":"minify"}: code

```
const prop="_foo",x="FOO";console.log({[prop]:1,[x]:2});
```

## prints {"mode":"copy"}: code

```
const prop="_foo",x="FOO";console.log({[prop]:1,[x]:2})
```

## prints {"mode":"minify","compress":{},"mangle":false,"toplevel":false}: code

```
const prop="_foo",x="FOO";console.log({_foo:1,[x]:2});
```
