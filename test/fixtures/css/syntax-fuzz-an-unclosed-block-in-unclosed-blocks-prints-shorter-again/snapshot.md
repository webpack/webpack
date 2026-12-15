## tokenizes: tokens

```
left-curly-bracket[0,1] left-curly-bracket[1,2] left-curly-bracket[2,3] left-curly-bracket[3,4] right-curly-bracket[4,5] right-curly-bracket[5,6] right-curly-bracket[6,7] ident[7,8] colon[8,9] semicolon[9,10] left-curly-bracket[10,11] delim[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[0,12]
    rules[0]: QualifiedRule[1,7] block[1,7]
      rules: QualifiedRule[2,6] block[2,6]
        rules: QualifiedRule[3,5] block[3,5]
    rules[1]: QualifiedRule[10,12] block[10,12]
    declarations: Declaration[7,9] name="a" name[7,8]
```

## parses: errors

```
error[12,12]:eof-in-qualified-rule
```

## prints {"mode":"beautify"}: code

```
 {
   {
     {
       {
      }
    }
  }
  a: ;
   {
    -;
  }
}

```

## prints {"mode":"minify"}: code

```
{{-}}
```

## prints {"mode":"copy"}: code

```
{{{{}}}a:;{-
```
