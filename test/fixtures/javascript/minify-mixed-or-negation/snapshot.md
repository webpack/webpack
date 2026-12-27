## tokenizes: tokens

```
if[0,2] ([3,4] !/~[4,5] ([5,6] name[6,9] instanceof[10,20] name[21,24] )[24,25] ||[26,28] name[29,33] )[33,34] {[35,36] name[47,51] =[52,53] null[54,58] ;[58,59] }[68,69] else[70,74] if[75,77] ([78,79] name[79,82] ||[83,85] !/~[86,87] ([87,88] name[88,91] &&[92,94] name[95,98] )[98,99] )[99,100] {[101,102] if[113,115] ([116,117] name[117,120] ([120,121] )[121,122] )[122,123] name[124,128] =[129,130] null[131,135] ;[135,136] }[145,146] end=147
```

## parses: tree

```
Program[0,147] sourceType="module"
  body: IfStatement[0,146]
    test: LogicalExpression[4,33] operator="||"
      left: UnaryExpression[4,25] prefix operator="!"
        argument: BinaryExpression[6,24] operator="instanceof"
          left: Identifier[6,9] name="foo"
          right: Identifier[21,24] name="Var"
      right: Identifier[29,33] name="open"
    consequent: BlockStatement[35,69]
      body: ExpressionStatement[47,59]
        expression: AssignmentExpression[47,58] operator="="
          left: Identifier[47,51] name="arg0"
          right: Literal[54,58] raw="null"
    alternate: IfStatement[75,146]
      test: LogicalExpression[79,99] operator="||"
        left: Identifier[79,82] name="que"
        right: UnaryExpression[86,99] prefix operator="!"
          argument: LogicalExpression[88,98] operator="&&"
            left: Identifier[88,91] name="foo"
            right: Identifier[95,98] name="bar"
      consequent: BlockStatement[101,146]
        body: IfStatement[113,136]
          test: CallExpression[117,122]
            callee: Identifier[117,120] name="baz"
          consequent: ExpressionStatement[124,136]
            expression: AssignmentExpression[124,135] operator="="
              left: Identifier[124,128] name="arg0"
              right: Literal[131,135] raw="null"
```

## prints {"mode":"beautify"}: code

```
if (!(foo instanceof Var) || open) {
  arg0 = null;
} else if (que || !(foo && bar)) {
  if (baz()) arg0 = null;
}
```

## prints {"mode":"minify"}: code

```
if(!(foo instanceof Var)||open){arg0=null}else if(que||!(foo&&bar)){if(baz())arg0=null}
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020}: code

```
(!(foo instanceof Var)||open||(que||!(foo&&bar))&&baz())&&(arg0=null);
```

## prints {"mode":"copy"}: code

```
if (!(foo instanceof Var) || open) {
          arg0 = null;
        } else if (que || !(foo && bar)) {
          if (baz()) arg0 = null;
        }

```
