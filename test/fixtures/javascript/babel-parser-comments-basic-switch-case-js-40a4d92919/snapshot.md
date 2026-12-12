## tokenizes: tokens

```
comment[0,6|2,4|0,2]/* name[7,10] comment[11,16|13,14|11,13]/* :[17,18] comment[19,24|21,22|19,21]/* switch[25,31] comment[32,37|34,35|32,34]/* ([38,39] comment[40,45|42,43|40,42]/* false[46,51] comment[52,57|54,55|52,54]/* )[58,59] comment[60,65|62,63|60,62]/* {[66,67] comment[72,77|74,75|72,74]/* case[78,82] comment[83,88|85,86|83,85]/* false[89,94] comment[95,100|97,98|95,97]/* :[101,102] comment[103,108|105,106|103,105]/* break[113,118] comment[119,125|121,123|119,121]/* name[126,129] comment[130,136|132,134|130,132]/* ;[137,138] comment[143,149|145,147|143,145]/* default[150,157] comment[158,164|160,162|158,160]/* :[165,166] comment[167,173|169,171|167,169]/* case[178,182] comment[183,189|185,187|183,185]/* false[190,195] comment[196,202|198,200|196,198]/* :[203,204] comment[205,211|207,209|205,207]/* {[212,213] comment[214,220|216,218|214,216]/* }[221,222] comment[223,229|225,227|223,225]/* }[232,233] end=234
```

## parses: tree

```
Program[0,234] sourceType="module"
  body: LabeledStatement[7,233]
    label: Identifier[7,10] name="foo"
    body: SwitchStatement[25,233]
      discriminant: Literal[46,51] value=false raw="false"
      cases[0]: SwitchCase[78,138]
        test: Literal[89,94] value=false raw="false"
        consequent: BreakStatement[113,138]
          label: Identifier[126,129] name="foo"
      cases[1]: SwitchCase[150,166]
      cases[2]: SwitchCase[178,222]
        test: Literal[190,195] value=false raw="false"
        consequent: BlockStatement[212,222]
```

## prints {"mode":"beautify"}: code

```
foo: switch (false) {
  case false:
  break foo;
  default:
  case false:
  {}
}
```

## prints {"mode":"minify"}: code

```
foo:switch(false){case false:break foo;default:case false:{}}
```

## prints {"mode":"copy"}: code

```
/*-1*/ foo /*0*/ : /*1*/ switch /*2*/ ( /*3*/ false /*4*/ ) /*5*/ {
    /*6*/ case /*7*/ false /*8*/ : /*9*/
    break /*10*/ foo /*11*/ ;
    /*12*/ default /*13*/ : /*14*/
    case /*15*/ false /*16*/ : /*17*/ { /*18*/ } /*19*/
  }

```
