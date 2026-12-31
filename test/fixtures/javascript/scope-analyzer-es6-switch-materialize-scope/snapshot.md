## tokenizes: tokens

```
switch[5,11] ([12,13] name[13,15] )[15,16] {[17,18] case[24,28] name[29,34] :[34,35] name[42,45] name[46,47] =[48,49] num[50,52] ;[52,53] name[60,61] ;[61,62] break[69,74] ;[74,75] default[82,89] :[89,90] name[97,100] name[101,105] =[106,107] num[108,110] ;[110,111] name[118,122] ;[122,123] }[128,129] end=133
```

## parses: tree

```
Program[0,133] sourceType="module"
  body: SwitchStatement[5,129]
    discriminant: Identifier[13,15] name="ok"
    cases[0]: SwitchCase[24,75]
      test: Identifier[29,34] name="hello"
      consequent[0]: VariableDeclaration[42,53] kind="let"
        declarations: VariableDeclarator[46,52]
          id: Identifier[46,47] name="i"
          init: Literal[50,52] value=20 raw="20"
      consequent[1]: ExpressionStatement[60,62]
        expression: Identifier[60,61] name="i"
      consequent[2]: BreakStatement[69,75]
    cases[1]: SwitchCase[82,123]
      consequent[0]: VariableDeclaration[97,111] kind="let"
        declarations: VariableDeclarator[101,110]
          id: Identifier[101,105] name="test"
          init: Literal[108,110] value=30 raw="30"
      consequent[1]: ExpressionStatement[118,123]
        expression: Identifier[118,122] name="test"
```

## prints {"mode":"beautify"}: code

```
switch (ok) {
  case hello:
    let i = 20;
    i;
    break;
  default:
    let test = 30;
    test;
}
```

## prints {"mode":"minify"}: code

```
switch(ok){case hello:let i=20;i;break;default:let test=30;test}
```

## prints {"mode":"copy"}: code

```

				switch (ok) {
					case hello:
						let i = 20;
						i;
						break;

					default:
						let test = 30;
						test;
				}
			
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    #2 switch SwitchStatement@5
      i [46,47] <- 46#2 60#2
      test [101,105] <- 101#2 118#2
free: ok 13#1, hello 29#2
```
