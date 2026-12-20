## tokenizes: tokens

```
do[0,2] ;[3,4] while[5,10] ([11,12] name[12,13] )[13,14] ;[14,15] switch[16,22] ([23,24] name[24,25] )[25,26] {[27,28] default[29,36] :[36,37] }[38,39] try[40,43] {[44,45] throw[46,51] num[52,53] ;[53,54] }[55,56] catch[57,62] {[63,64] }[65,66] with[67,71] ([72,73] name[73,74] )[74,75] name[76,77] ([77,78] )[78,79] ;[79,80] debugger[81,89] ;[89,90] ;[91,92] end=92
```

## parses: tree

```
Program[0,92] sourceType="script"
  body[0]: DoWhileStatement[0,15]
    body: EmptyStatement[3,4]
    test: Identifier[12,13] name="a"
  body[1]: SwitchStatement[16,39]
    discriminant: Identifier[24,25] name="b"
    cases: SwitchCase[29,37]
  body[2]: TryStatement[40,66]
    block: BlockStatement[44,56]
      body: ThrowStatement[46,54]
        argument: Literal[52,53] value=1 raw="1"
    handler: CatchClause[57,66]
      body: BlockStatement[63,66]
  body[3]: WithStatement[67,80]
    object: Identifier[73,74] name="c"
    body: ExpressionStatement[76,80]
      expression: CallExpression[76,79]
        callee: Identifier[76,77] name="d"
  body[4]: DebuggerStatement[81,90]
  body[5]: EmptyStatement[91,92]
```

## parses {"entry":"parse","options":{"ecmaVersion":2019}}: estree

```
Program[0,92](body=[DoWhileStatement[0,15](body=EmptyStatement[3,4]() test=Identifier[12,13](name="a")),SwitchStatement[16,39](discriminant=Identifier[24,25](name="b") cases=[SwitchCase[29,37](consequent=[] test=null)]),TryStatement[40,66](block=BlockStatement[44,56](body=[ThrowStatement[46,54](argument=Literal[52,53](value=1 raw="1"))]) handler=CatchClause[57,66](param=null body=BlockStatement[63,66](body=[])) finalizer=null),WithStatement[67,80](object=Identifier[73,74](name="c") body=ExpressionStatement[76,80](expression=CallExpression[76,79](callee=Identifier[76,77](name="d") arguments=[]))),DebuggerStatement[81,90](),EmptyStatement[91,92]()] sourceType="script")
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (1:67)
```
