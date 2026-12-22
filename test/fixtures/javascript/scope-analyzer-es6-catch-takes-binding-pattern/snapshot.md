## tokenizes: tokens

```
try[5,8] {[9,10] }[15,16] catch[17,22] ([23,24] {[24,25] name[26,27] ,[27,28] name[29,30] ,[30,31] name[32,33] ,[33,34] name[35,36] }[37,38] )[38,39] {[40,41] name[47,50] name[51,52] =[53,54] num[55,57] ;[57,58] name[64,65] ;[65,66] name[72,73] ;[73,74] name[80,81] ;[81,82] name[88,89] ;[89,90] }[95,96] end=100
```

## parses: tree

```
Program[0,100] sourceType="module"
  body: TryStatement[5,96]
    block: BlockStatement[9,16]
    handler: CatchClause[17,96]
      param: ObjectPattern[24,38]
        properties[0]: Property[26,27] shorthand kind="init"
          key: Identifier[26,27] name="a"
          value: Identifier[26,27] name="a"
        properties[1]: Property[29,30] shorthand kind="init"
          key: Identifier[29,30] name="b"
          value: Identifier[29,30] name="b"
        properties[2]: Property[32,33] shorthand kind="init"
          key: Identifier[32,33] name="c"
          value: Identifier[32,33] name="c"
        properties[3]: Property[35,36] shorthand kind="init"
          key: Identifier[35,36] name="d"
          value: Identifier[35,36] name="d"
      body: BlockStatement[40,96]
        body[0]: VariableDeclaration[47,58] kind="let"
          declarations: VariableDeclarator[51,57]
            id: Identifier[51,52] name="e"
            init: Literal[55,57] value=20 raw="20"
        body[1]: ExpressionStatement[64,66]
          expression: Identifier[64,65] name="a"
        body[2]: ExpressionStatement[72,74]
          expression: Identifier[72,73] name="b"
        body[3]: ExpressionStatement[80,82]
          expression: Identifier[80,81] name="c"
        body[4]: ExpressionStatement[88,90]
          expression: Identifier[88,89] name="d"
```

## prints {"mode":"beautify"}: code

```
try {} catch ({ a, b, c, d }) {
  let e = 20;
  a;
  b;
  c;
  d;
}
```

## prints {"mode":"minify"}: code

```
try{}catch({a,b,c,d}){let e=20;a;b;c;d}
```

## prints {"mode":"copy"}: code

```

				try {
				} catch ({ a, b, c, d }) {
					let e = 20;
					a;
					b;
					c;
					d;
				}
			
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    #2 catch CatchClause@17
      a [26,27] <- 64#3
      b [29,30] <- 72#3
      c [32,33] <- 80#3
      d [35,36] <- 88#3
      #3 block BlockStatement@40
        e [51,52] <- 51#3
shorthands: 26 29 32 35
```
